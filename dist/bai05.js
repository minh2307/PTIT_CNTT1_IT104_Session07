"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.userAcc = exports.Account = void 0;
class Account {
    constructor(id, userName, password, isLogin, role) {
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
exports.Account = Account;
var UserStatus;
(function (UserStatus) {
    UserStatus["ACTIVE"] = "ACTIVE";
    UserStatus["BANNED"] = "BANNED";
})(UserStatus || (UserStatus = {}));
class userAcc extends Account {
    constructor(id, userName, password, isLogin, role, status) {
        super(id, userName, password, isLogin, role);
        this.status = status;
    }
    login() {
        if (this.status == UserStatus.ACTIVE) {
            console.log("Cho phép đăng nhập");
            this.isLogin = true;
        }
        else {
            console.log("Tài khoản đã bị khoá");
        }
    }
}
exports.userAcc = userAcc;
let u1 = new userAcc(1, "Minh", "123456", false, "user", UserStatus.ACTIVE);
// u1.login();
