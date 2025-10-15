import {
  BaseEntity,
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from "typeorm";
import { User } from "./user.entity";
import { Application } from "./Application.entity";
import { boolean } from "zod";
import { JobFormField } from "./JobFormField";

export enum JobCategories {
  DELIVERY = "Delivery",
  SALES = "Sales & Marketing",
  CATERING = "Catering / Food Service",
  EVENT_STAFF = "Event Staff / Ushering",
  CLEANING = "Cleaning / Housekeeping",
  RETAIL = "Retail / Cashier / Store Assistant",
  TUTORING = "Tutoring / Teaching",
  TECH_SUPPORT = "IT Support / Hardware / Networking",
  DESIGN = "Graphic Design / UI-UX",
  CONTENT_WRITING = "Content Writing / Copywriting",
  SOCIAL_MEDIA = "Social Media Management",
  PHOTOGRAPHY = "Photography / Videography",
  DATA_ENTRY = "Data Entry / Typing",
  CUSTOMER_SERVICE = "Customer Service / Call Center",
  DELIVERY_DRIVER = "Driver / Courier / Rider",
  TRANSLATION = "Translation / Language Work",
  ADMIN_ASSISTANT = "Administrative Assistant",
  BABYSITTING = "Babysitting / Child Care",
  PET_CARE = "Pet Care / Dog Walking",
  BEAUTY = "Beauty / Salon / Spa",
  FITNESS = "Fitness Trainer / Yoga / Gym Assistant",
  FIELD_PROMOTION = "Field Promotion / Brand Ambassador",
  MANUAL_LABOR = "Manual Labor / Helper / Packing",
  CONSTRUCTION = "Construction / Maintenance",
  ELECTRICIAN = "Electrician / Technician",
  PLUMBING = "Plumbing / Repair",
  GARDENING = "Gardening / Landscaping",
  COOKING = "Cooking / Kitchen Assistant",
  SECURITY = "Security / Guard",
  FREELANCE_TECH = "Freelance Tech / Web / App Dev",
  VIDEO_EDITING = "Video Editing / Animation",
  MUSIC = "Music / DJ / Sound Operator",
  HEALTHCARE = "Healthcare Assistant / Nursing / Medical Aid",
  RESEARCH = "Research Assistant / Data Collection",
  WAREHOUSE = "Warehouse / Inventory / Logistics",
  OFFICE = "Office / Clerk / Receptionist",
  ONLINE_SELLING = "Online Selling / E-Commerce Assistant",
  DELIVERY_PACKING = "Packing / Sorting / Parcel Work",
  REAL_ESTATE = "Real Estate / Property Assistant",
  VOLUNTEERING = "Volunteering / NGO / Community Work",
  SURVEY = "Survey / Market Research",
  HOSPITALITY = "Hotel / Front Desk / Waiter",
  DRIVING = "Driver / Chauffeur",
  AGRICULTURE = "Agriculture / Farm Work",
  TAILORING = "Tailoring / Garment Work",
  WAREHOUSE_LABOR = "Warehouse / Loader / Unloader",
  OTHERS = "Others / Miscellaneous",
}

@Entity("jobs")
export class Job extends BaseEntity {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @ManyToOne(() => User, { onDelete: "CASCADE" })
  @JoinColumn({ name: "employer_id" })
  employer: User;

  @Column()
  title: string;

  @Column({ enum: JobCategories, default: JobCategories.OTHERS })
  category: JobCategories;

  @Column("text")
  description: string;

  @Column({ nullable: true })
  location: string;

  @Column({ type: "decimal", nullable: true })
  payPerHour: number;

  @OneToMany(() => JobFormField, (field) => field.job, { cascade: true })
  formFields: JobFormField[];

  @Column({ type: "boolean", default: true })
  status: boolean;

  @OneToMany(() => Application, (app) => app.job)
  applications: Application[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
