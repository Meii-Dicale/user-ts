import { Model, InferAttributes, CreationOptional } from 'sequelize';
export declare class User extends Model<InferAttributes<User>> {
    id: CreationOptional<number>;
    username: string;
    email: string;
    password: string;
    createdAt: CreationOptional<Date>;
    updatedAt: CreationOptional<Date>;
}
export default User;
//# sourceMappingURL=user.d.ts.map