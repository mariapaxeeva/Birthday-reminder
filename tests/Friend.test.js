const Friend = require('../Friend');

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

