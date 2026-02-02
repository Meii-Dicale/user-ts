import { Model, InferAttributes, CreationOptional } from 'sequelize';
export declare class Commande extends Model<InferAttributes<Commande>> {
    id: CreationOptional<number>;
    userId: number;
    productId: number;
    quantity: number;
    createdAt: CreationOptional<Date>;
    updatedAt: CreationOptional<Date>;
}
export default Commande;
//# sourceMappingURL=commande.d.ts.map