class BirthdayReminder {
    constructor() {
        this.friends = [];
    }

    addFriend(friend) {
        // todo: реализовать позже
        this.friends.push(friend);
    }

     removeFriend(friend) {
        // todo: реализовать позже
        const index = this.friends.indexOf(friend);
        if (index !== -1) {
            this.friends.splice(index, 1);
        }
    }
    
    getAllFriends() {
        return this.friends;
    }
}

module.exports = BirthdayReminder;