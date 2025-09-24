import { DataTypes, Model } from "sequelize";
import { sequelize } from "../database/db";
import { Order } from "./order";

export interface PaymentI {
  id?: number;
  orderId: number;
  date: string;
  amount: number;
  method: "CASH" | "CARD" | "TRANSFER";
  status: "PENDING" | "COMPLETED" | "FAILED";
}

export class Payment extends Model<PaymentI> implements PaymentI {
  public id!: number;
  public orderId!: number;
  public date!: string;
  public amount!: number;
  public method!: "CASH" | "CARD" | "TRANSFER";
  public status!: "PENDING" | "COMPLETED" | "FAILED";
}

Payment.init(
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
    amount: {
      type: DataTypes.FLOAT,
      allowNull: false,
    },
    method: {
      type: DataTypes.ENUM("CASH", "CARD", "TRANSFER"),
      allowNull: false,
    },
    status: {
      type: DataTypes.ENUM("PENDING", "COMPLETED", "FAILED"),
      defaultValue: "PENDING",
    },
  },
  {
    sequelize,
    modelName: "Payment",
    tableName: "payments",
    timestamps: false,
  }
);

Payment.belongsTo(Order, { foreignKey: "orderId", as: "order" });
Order.hasMany(Payment, { foreignKey: "orderId", as: "payments" });