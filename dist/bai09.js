"use strict";
class User {
    constructor(id, pots, followers) {
        this.id = id;
        this.pots = pots;
        this.followers = followers;
    }
    createPost() { }
    comment() { }
    follow() { }
    likePost() { }
    viewFeed() { }
}
class Post {
    constructor(id, like, comments, userId, content) {
        this.id = id;
        this.like = like;
        this.comments = comments;
        this.content = content;
        this.userId = userId;
    }
    addList() { }
    addComment() { }
}
class Commnets {
}
