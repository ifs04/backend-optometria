import { DataTypes, Model } from "sequelize";
import { sequelize } from "../database/db";
import { Supplier } from "./supplier";

export interface LensI {
  id?: number;
  image: string;
  type: string;
  material: string;
  treatment?: string;
  price: number;
  stock: number;
  supplierId: number;
}

export class Lens extends Model<LensI> implements LensI {
  public id!: number;
  public image!: string;
  public type!: string;
  public material!: string;
  public treatment?: string;
  public price!: number;
  public stock!: number;
  public supplierId!: number;
}

Lens.init(
  {
    image: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    type: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    material: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    treatment: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    price: {
      type: DataTypes.FLOAT,
      allowNull: false,
    },
    stock: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
    },
    supplierId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: Supplier,
        key: "id",
      },
    },
  },
  {
    sequelize,
    modelName: "Lens",
    tableName: "lenses",
    timestamps: false,
  }
);


Lens.belongsTo(Supplier, { foreignKey: "supplierId", as: "supplier" });
Supplier.hasMany(Lens, { foreignKey: "supplierId", as: "lenses" });