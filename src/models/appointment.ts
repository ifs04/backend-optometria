import { DataTypes, Model } from "sequelize";
import { sequelize } from "../database/db";
import { Patient } from "./patient"; 
import { Optometrist } from "./optometrist"; 

export interface AppointmentI {
  id?: number;
  patientId: number;
  optometristId: number;
  date: string;
  reason: string;
  status: "PENDING" | "ATTENDED" | "CANCELLED";
}

export class Appointment extends Model<AppointmentI> implements AppointmentI {
  public id!: number;
  public patientId!: number;
  public optometristId!: number;
  public date!: string;
  public reason!: string;
  public status!: "PENDING" | "ATTENDED" | "CANCELLED";
}

Appointment.init(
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
    reason: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    status: {
      type: DataTypes.ENUM("PENDING", "ATTENDED", "CANCELLED"),
      defaultValue: "PENDING",
    },
  },
  {
    sequelize,
    modelName: "Appointment",
    tableName: "appointments",
    timestamps: false,
  }
);


Appointment.belongsTo(Patient, { foreignKey: "patientId", as: "patient" });
Patient.hasMany(Appointment, { foreignKey: "patientId", as: "appointments" });

Appointment.belongsTo(Optometrist, { foreignKey: "optometristId", as: "optometrist" });
Optometrist.hasMany(Appointment, { foreignKey: "optometristId", as: "appointments" });