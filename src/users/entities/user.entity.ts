// import { from } from "rxjs";
import {
    Column,
    Entity,
    PrimaryGeneratedColumn,
} from 'typeorm';

@Entity()
export class User {
    @PrimaryGeneratedColumn()
    id: number;
    @Column({ type: 'varchar', length: 225 })
    name;

    @Column({ type: 'varchar', length: 225 })
    lastname;
}