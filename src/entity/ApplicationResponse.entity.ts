import {
  BaseEntity,
  Column,
  CreateDateColumn,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { Application } from "./Application.entity";
import { JobFormField } from "./JobFormField";

export interface AttachmentValue {
  secure_url?: string;
  public_id?: string;
  format?: string;
  resource_type?: string;
  bytes?: number;
  width?: number;
  height?: number;
  duration?: number;
  created_at?: string;
  original_filename?: string;
  mimetype?: string;
  url?: string; // for text/link
  content?: string; // for text content
}

@Entity("application_responses")
export class ApplicationResponse extends BaseEntity {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @ManyToOne(() => Application, (app) => app.responses, { onDelete: "CASCADE" })
  application: Application;

  @ManyToOne(() => JobFormField, { onDelete: "CASCADE" })
  field: JobFormField;

  @Column("json", { nullable: true })
  answer: string | AttachmentValue | AttachmentValue[];
  // can store:
  // - text (string)
  // - single file/image/doc (AttachmentValue)
  // - multiple files/images/docs (AttachmentValue[])

  @CreateDateColumn()
  submittedAt: Date;
}
