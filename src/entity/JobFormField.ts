import {
  BaseEntity,
  Column,
  CreateDateColumn,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { Job } from "./Job.entity";

export enum FieldType {
  TEXT = "text",
  TEXTAREA = "textarea",
  NUMBER = "number",
  FILE = "file",
  SELECT = "select",
  RADIO = "radio",
  CHECKBOX = "checkbox",
}

@Entity("job_form_fields")
export class JobFormField extends BaseEntity {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @ManyToOne(() => Job, (job) => job.formFields, { onDelete: "CASCADE" })
  job: Job;

  @Column()
  label: string; // e.g. "Why should we hire you?"

  @Column({
    type: "enum",
    enum: FieldType,
    default: FieldType.TEXT,
  })
  fieldType: FieldType;

  @Column({ type: "text", nullable: true })
  options: string | null; // For select/radio/checkbox (comma-separated or JSON)

  @Column({ default: false })
  required: boolean;

  @CreateDateColumn()
  createdAt: Date;
}
