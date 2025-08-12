class Post {
  id: number;
  like: number[] = [];
  comments: Comments[] = [];
  userId: number;
  content: string;

  constructor(
    id: number,
    like: number[],
    comments: Comments[],
    userId: number,
    content: string
  ) {
    this.id = id;
    this.like = like;
    this.comments = comments;
    this.content = content;
    this.userId = userId;
  }

  addLike(userId: number) {
    if (!this.like.includes(userId)) {
      this.like.push(userId);
    }
  }

  addComment(comment: Comments) {
    this.comments.push(comment);
  }
}

class Comments {
  id: number;
  userId: number;
  content: string;
  replines: Comments[] = [];

  constructor(id: number, userId: number, content: string) {
    this.id = id;
    this.userId = userId;
    this.content = content;
  }

  addReply(reply: Comments) {
    this.replines.push(reply);
  }
}

class User {
  id: number;
  posts: Post[];
  followers: User[];
  constructor(id: number, posts: Post[], followers: User[]) {
    this.id = id;
    this.posts = posts;
    this.followers = followers;
  }

  createPost(content: string) {
    let newPost = new Post(Date.now(), [], [], this.id, content);
    this.posts.push(newPost);
  }

  comment(postId: number, commentContent: string) {
    let findPost = this.posts.find((e) => e.id == postId);

    if (findPost) {
      let newComment = new Comments(Date.now(), this.id, commentContent);
      findPost.addComment(newComment);
    }
  }

  follow(user: User) {
    if (this.followers.indexOf(user) === -1) {
      this.followers.push(user);
    }
  }

  likePost(postId: number) {
    let findPost = this.posts.find((e) => e.id === postId);
    if (findPost) {
      findPost.addLike(this.id);
    }
  }

  viewFeed() {
    for (const user of this.followers) {
      for (const post of user.posts) {
        console.log(`User ${user.id} posted: ${post.content}`);
      }
    }
  }
}

const user1 = new User(1, [], []);
const user2 = new User(2, [], []);

user1.createPost("Xin chào đây là bài đăng đầu tiên");

user2.follow(user1);

const postIdUser1 = user1.posts[0].id;

user1.posts[0].addLike(user2.id);

const commentContent = "Bài viết hay quá";
user1.posts[0].addComment(new Comments(Date.now(), user2.id, commentContent));

user2.viewFeed();

// console.log(JSON.stringify(user1.posts, null, 2));
