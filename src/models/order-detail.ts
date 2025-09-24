import { DataTypes, Model } from "sequelize";
import { sequelize } from "../database/db";
import { Order } from "./order";

export interface OrderDetailI {
  id?: number;
  orderId: number;
  productType: "LENS" | "FRAME";
  productId: number;
  quantity: number;
  unitPrice: number;
  graduation?: string;
  subtotal: number;
}

export class OrderDetail extends Model<OrderDetailI> implements OrderDetailI {
  public id!: number;
  public orderId!: number;
  public productType!: "LENS" | "FRAME";
  public productId!: number;
  public quantity!: number;
  public unitPrice!: number;
  public graduation?: string;
  public subtotal!: number;
}

OrderDetail.init(
  {
    orderId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: Order,
        key: "id",
      },
    },
    productType: {
      type: DataTypes.ENUM("LENS", "FRAME"),
      allowNull: false,
    },
    productId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    quantity: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 1,
    },
    unitPrice: {
      type: DataTypes.FLOAT,
      allowNull: false,
    },
    graduation: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    subtotal: {
      type: DataTypes.FLOAT,
      allowNull: false,
    },
  },
  {
    sequelize,
    modelName: "OrderDetail",
    tableName: "order_details",
    timestamps: false,
  }
);


OrderDetail.belongsTo(Order, { foreignKey: "orderId", as: "order" });
Order.hasMany(OrderDetail, { foreignKey: "orderId", as: "details" });