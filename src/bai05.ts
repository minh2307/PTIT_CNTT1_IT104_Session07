export class Account {
  id: number;
  userName: string;
  password: string;
  isLogin: boolean;
  role: string;
  constructor(
    id: number,
    userName: string,
    password: string,
    isLogin: boolean,
    role: string
  ) {
    this.id = id;
    this.isLogin = isLogin;
    this.userName = userName;
    this.password = password;
    this.role = role;
  }

  login() {
    if (this.isLogin) {
      console.log("Đăng xuất thành công");
      this.isLogin = false;
    }
  }
}

enum UserStatus {
  ACTIVE = "ACTIVE",
  BANNED = "BANNED",
}

export class userAcc extends Account {
  status: UserStatus;
  constructor(
    id: number,
    userName: string,
    password: string,
    isLogin: boolean,
    role: string,
    status: UserStatus
  ) {
    super(id, userName, password, isLogin, role);
    this.status = status;
  }

  login(): void {
    if (this.status == UserStatus.ACTIVE) {
      console.log("Cho phép đăng nhập");
      this.isLogin = true;
    } else {
      console.log("Tài khoản đã bị khoá");
    }
  }
}

let u1 = new userAcc(1, "Minh", "123456", false, "user", UserStatus.ACTIVE);

// u1.login();
