import { DataTypes, Model } from "sequelize";
import { sequelize } from "../database/db";
import { Patient } from "./patient";
import { Optometrist } from "./optometrist";

export interface OrderI {
  id?: number;
  patientId: number;
  optometristId: number;
  date: string;
  total: number;
  status: "PENDING" | "IN_PROCESS" | "DELIVERED" | "CANCELLED";
}

export class Order extends Model<OrderI> implements OrderI {
  public id!: number;
  public patientId!: number;
  public optometristId!: number;
  public date!: string;
  public total!: number;
  public status!: "PENDING" | "IN_PROCESS" | "DELIVERED" | "CANCELLED";
}

Order.init(
  {
    patientId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: Patient,
        key: "id",
      },
    },
    optometristId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: Optometrist,
        key: "id",
      },
    },
    date: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    total: {
      type: DataTypes.FLOAT,
      allowNull: false,
      defaultValue: 0,
    },
    status: {
      type: DataTypes.ENUM("PENDING", "IN_PROCESS", "DELIVERED", "CANCELLED"),
      defaultValue: "PENDING",
    },
  },
  {
    sequelize,
    modelName: "Order",
    tableName: "orders",
    timestamps: false,
  }
);


Order.belongsTo(Patient, { foreignKey: "patientId", as: "patient" });
Patient.hasMany(Order, { foreignKey: "patientId", as: "orders" });

Order.belongsTo(Optometrist, { foreignKey: "optometristId", as: "optometrist" });
Optometrist.hasMany(Order, { foreignKey: "optometristId", as: "orders" });

