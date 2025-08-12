"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const bai05_1 = require("./bai05");
var UserStatus;
(function (UserStatus) {
    UserStatus["ACTIVE"] = "ACTIVE";
    UserStatus["BANNED"] = "BANNED";
})(UserStatus || (UserStatus = {}));
let u2 = new bai05_1.userAcc(1, "Minh1", "123456", false, "user", UserStatus.ACTIVE);
let u3 = new bai05_1.userAcc(2, "Minh2", "123456", false, "user", UserStatus.ACTIVE);
let u4 = new bai05_1.userAcc(3, "Minh3", "123456", false, "user", UserStatus.ACTIVE);
let u5 = new bai05_1.userAcc(4, "Minh4", "123456", false, "user", UserStatus.ACTIVE);
let user = [u2, u3, u4, u5];
class AdminAcc extends bai05_1.Account {
    banUser(id) {
        let flag = user.find((e) => {
            return e.id === id;
        });
        if (!flag) {
            console.log("Không tìm thấy id nào trùng vói id mà bạn muốn tìm");
        }
        else {
            flag.status = UserStatus.BANNED;
            console.log("Đã ban user");
        }
    }
}
let adminAcc = new AdminAcc(99, "Admin", "root123", false, "admin");
adminAcc.banUser(1);
