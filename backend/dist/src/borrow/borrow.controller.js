"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BorrowController = void 0;
const common_1 = require("@nestjs/common");
const borrow_service_1 = require("./borrow.service");
const borrow_dto_1 = require("./dto/borrow.dto");
const jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
const swagger_1 = require("@nestjs/swagger");
let BorrowController = class BorrowController {
    constructor(borrowService) {
        this.borrowService = borrowService;
    }
    borrow(borrowBookDto) {
        return this.borrowService.borrow(borrowBookDto);
    }
    returnBook(borrowBookDto) {
        return this.borrowService.returnBook(borrowBookDto);
    }
    listBorrowed(userId) {
        return this.borrowService.listBorrowed(userId);
    }
};
exports.BorrowController = BorrowController;
__decorate([
    (0, common_1.Post)('borrow'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiBearerAuth)(),
    (0, swagger_1.ApiOperation)({ summary: 'Borrow a book (Protected)' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [borrow_dto_1.BorrowBookDto]),
    __metadata("design:returntype", void 0)
], BorrowController.prototype, "borrow", null);
__decorate([
    (0, common_1.Post)('return'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiBearerAuth)(),
    (0, swagger_1.ApiOperation)({ summary: 'Return a book (Protected)' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [borrow_dto_1.BorrowBookDto]),
    __metadata("design:returntype", void 0)
], BorrowController.prototype, "returnBook", null);
__decorate([
    (0, common_1.Get)('users/:userId/borrowed'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiBearerAuth)(),
    (0, swagger_1.ApiOperation)({ summary: 'List borrowed books for user (Protected)' }),
    __param(0, (0, common_1.Param)('userId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], BorrowController.prototype, "listBorrowed", null);
exports.BorrowController = BorrowController = __decorate([
    (0, swagger_1.ApiTags)('borrow'),
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [borrow_service_1.BorrowService])
], BorrowController);
//# sourceMappingURL=borrow.controller.js.map