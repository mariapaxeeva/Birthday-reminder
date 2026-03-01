class BirthdayReminder {
    constructor() {
        this.friends = [];
    }

    addFriend(friend) {
        // todo: реализовать позже
        this.friends.push(friend);
    }

    getAllFriends() {
        return this.friends;
    }
}

module.exports = BirthdayReminder;