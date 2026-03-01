const BirthdayReminder = require('../BirthdayReminder.js');
const Friend = require('../Friend');

test('BirthdayReminder класс должен быть создан', () => {
    const reminder = new BirthdayReminder();
    expect(reminder).toBeDefined();
});

test('Класс BirthdayReminder должен позволять записывать друзей', () => {
    const reminder = new BirthdayReminder();
    const friend = new Friend('Иван Иванов', '1990-05-15');
    
    reminder.addFriend(friend);
    
    expect(reminder.getAllFriends()).toContain(friend);
});

test('Класс BirthdayReminder должен позволять удалять друзей', () => {
    const reminder = new BirthdayReminder();
    const friend = new Friend('Иван Иванов', '1990-05-15');
    
    reminder.addFriend(friend);
    reminder.removeFriend(friend);
    
    expect(reminder.getAllFriends()).not.toContain(friend);
});