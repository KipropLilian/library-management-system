"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.runSerializable = runSerializable;
const common_1 = require("@nestjs/common");
const client_1 = require("@prisma/client");
async function runSerializable(prisma, fn) {
    try {
        return await prisma.$transaction(fn, {
            isolationLevel: client_1.Prisma.TransactionIsolationLevel.Serializable,
        });
    }
    catch (err) {
        if (err instanceof client_1.Prisma.PrismaClientKnownRequestError && err.code === 'P2034') {
            throw new common_1.ConflictException('This change conflicted with another one. Please try again.');
        }
        throw err;
    }
}
//# sourceMappingURL=transactions.js.map