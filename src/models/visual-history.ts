import { DataTypes, Model } from "sequelize";
import { sequelize } from "../database/db";
import { Patient } from "./patient";


export interface VisualHistoryI {
  id?: number;
  patientId: number;
  observations: string;
  date: Date;
}


export class VisualHistory extends Model<VisualHistoryI> implements VisualHistoryI {
  public id!: number;
  public patientId!: number;
  public observations!: string;
  public date!: Date;
}

VisualHistory.init(
  {
    patientId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "patients", 
        key: "id",
      },
    },
    observations: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    date: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
  },
  {
    sequelize,
    modelName: "VisualHistory",
    tableName: "visual_histories",
    timestamps: false,
  }
);


Patient.hasMany(VisualHistory, {
  foreignKey: "patientId",
  as: "visualHistories",
});
VisualHistory.belongsTo(Patient, {
  foreignKey: "patientId",
  as: "patient",
});