import { Injectable } from "@nestjs/common";
import { UserEntity } from "src/users/entities/user.entity";
import { Column, CreateDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn, Timestamp, UpdateDateColumn } from "typeorm";

@Entity({name:'categories'})
export class CategoryEntity {
    @PrimaryGeneratedColumn()
    id:number
    @Column()
    title:string
    @Column()
    description:string
    @CreateDateColumn()
    CreatedAt:Timestamp
    @UpdateDateColumn()
    UpdatedAt:Timestamp

    @ManyToOne(()=>UserEntity,(user)=>user.categories)addedBy:UserEntity


}
