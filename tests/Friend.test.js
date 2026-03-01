const Friend = require('../Friend');

const mockDate = (year, month, day) => {
    const realDate = Date;
    global.Date = class extends realDate {
        constructor(...args) {
            if (args.length === 0) {
                return new realDate(year, month - 1, day);
            }
            return new realDate(...args);
        }
    };
};

afterEach(() => {
    global.Date = Date;
});

test('Friend класс должен быть создан', () => {
    const friend = new Friend('Иван Иванов', '1990-05-15');
    expect(friend).toBeDefined();
});

test('Класс Friend должен возвращать корректные имена для разных значений', () => {
    const friend1 = new Friend('Иван Иванов', '1990-05-15');
    const friend2 = new Friend('Марина Петрова', '1985-10-20');
    
    expect(friend1.getName()).toBe('Иван Иванов');
    expect(friend2.getName()).toBe('Марина Петрова');
});

test('Класс Friend должен возвращать корректные даты рождения для разных значений', () => {
    const friend1 = new Friend('Иван Иванов', '1990-05-15');
    const friend2 = new Friend('Мария Петрова', '1985-10-20');
    
    expect(friend1.getBirthDate()).toBe('1990-05-15');
    expect(friend2.getBirthDate()).toBe('1985-10-20');
});

test('Класс Friend должен возвращать корректный возраст', () => {
    mockDate(2026, 5, 15); // 15 мая 2026
    
    const friend1 = new Friend('Иван Иванов', '1990-05-15');
    const friend2 = new Friend('Марина Петрова', '1985-10-20');
    const friend3 = new Friend('Альберт Блэк', '2000-12-25');
    
    expect(friend1.getAge()).toBe(36); // 2026 - 1990
    expect(friend2.getAge()).toBe(40); // 2026 - 1985 - 1 (день рождения еще не наступил)
    expect(friend3.getAge()).toBe(25); // 2026 - 2000 - 1
});

test('Класс Friend должен возвращать корректный возраст, когда ДР уже был в этом году', () => {
    mockDate(2026, 10, 25); // 25 октября 2026
    
    const friend1 = new Friend('Иван Иванов', '1990-05-15'); // ДР уже был
    const friend2 = new Friend('Марина Петрова', '1985-10-20'); // ДР прошел 5 дней назад
    const friend3 = new Friend('Альберь Блэк', '2000-12-25'); // ДР еще не был
    
    expect(friend1.getAge()).toBe(36);
    expect(friend2.getAge()).toBe(41); // 2026 - 1985 (ДР уже прошел)
    expect(friend3.getAge()).toBe(25); // 2026 - 2000 - 1
});

