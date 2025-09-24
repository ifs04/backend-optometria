import { DataTypes, Model } from "sequelize";
import { sequelize } from "../database/db";
import { Order } from "./order";

export interface DeliveryI {
  id?: number;
  orderId: number;
  date: string;
  status: "PENDING" | "READY" | "DELIVERED";
  observations?: string;
}

export class Delivery extends Model<DeliveryI> implements DeliveryI {
  public id!: number;
  public orderId!: number;
  public date!: string;
  public status!: "PENDING" | "READY" | "DELIVERED";
  public observations?: string;
}

Delivery.init(
  {
    orderId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: Order,
        key: "id",
      },
    },
    date: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    status: {
      type: DataTypes.ENUM("PENDING", "READY", "DELIVERED"),
      defaultValue: "PENDING",
    },
    observations: {
      type: DataTypes.STRING,
      allowNull: true,
    },
  },
  {
    sequelize,
    modelName: "Delivery",
    tableName: "deliveries",
    timestamps: false,
  }
);

Delivery.belongsTo(Order, { foreignKey: "orderId", as: "order" });
Order.hasMany(Delivery, { foreignKey: "orderId", as: "deliveries" });