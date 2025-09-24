import { DataTypes, Model } from "sequelize";
import { sequelize } from "../database/db";
import { Supplier } from "./supplier";

export interface FrameI {
  id?: number;
  brand: string;
  model: string;
  material: string;
  color: string;
  price: number;
  stock: number;
  supplierId: number;
  image: string;
}

export class Frame extends Model<FrameI> implements FrameI {
  public id!: number;
  public brand!: string;
  public model!: string;
  public material!: string;
  public color!: string;
  public price!: number;
  public stock!: number;
  public supplierId!: number;
  public image!: string;
}

Frame.init(
  {
    brand: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    model: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    material: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    color: {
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
    },
    image: {
      type: DataTypes.STRING,
      allowNull: true,
    },
  },
  {
    sequelize,
    modelName: "Frame",
    tableName: "frames",
    timestamps: false,
  }
);

Frame.belongsTo(Supplier, { foreignKey: "supplierId", as: "supplier" });
Supplier.hasMany(Frame, { foreignKey: "supplierId", as: "frames" });