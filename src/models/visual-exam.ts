import { DataTypes, Model } from "sequelize";
import { sequelize } from "../database/db";

import { Appointment } from "./appointment";
import { EyeExamI } from "./eye-exam";

export interface VisualExamI {
  id?: number;
  appointmentId: number;       
  date: string;                
  prescription?: string;      
  od: EyeExamI;                
  oi: EyeExamI;              
}

export class VisualExam extends Model<VisualExamI> implements VisualExamI {
  public id!: number;
  public appointmentId!: number;
  public date!: string;
  public prescription?: string;
  public od!: EyeExamI;
  public oi!: EyeExamI;
}

VisualExam.init(
  {
    appointmentId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: Appointment,
        key: "id",
      },
    },
    date: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    prescription: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    od: {
      type: DataTypes.JSON,
      allowNull: false,
    },
    oi: {
      type: DataTypes.JSON,
      allowNull: false,
    },
  },
  {
    sequelize,
    modelName: "VisualExam",
    tableName: "visual_exams",
    timestamps: false,
  }
);

VisualExam.belongsTo(Appointment, { foreignKey: "appointmentId", as: "appointment" });
Appointment.hasOne(VisualExam, { foreignKey: "appointmentId", as: "visualExam" });