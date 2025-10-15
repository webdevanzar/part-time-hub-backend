import {
  BaseEntity,
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from "typeorm";
import { Job } from "./Job.entity";
import { User } from "./user.entity";
import { JobFormField } from "./JobFormField";
import { ApplicationResponse } from "./ApplicationResponse.entity";

export enum ApplicationStatus {
  PENDING = "pending",
  ACCEPTED = "accepted",
  REJECTED = "rejected",
}

@Entity("applications")
export class Application extends BaseEntity {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @ManyToOne(() => Job, (job) => job.applications, { onDelete: "CASCADE" })
  job: Job;

  @ManyToOne(() => User, { onDelete: "CASCADE" })
  @JoinColumn({ name: "seeker_id" })
  seeker: User;

  @OneToMany(() => ApplicationResponse, (response) => response.application, { cascade: true })
  responses: ApplicationResponse[];

  @Column({ type: "enum", enum: ApplicationStatus, default: ApplicationStatus.PENDING })
  status: ApplicationStatus;

  @Column({ nullable: true })
  message: string;

  @CreateDateColumn()
  appliedAt: Date;
}

