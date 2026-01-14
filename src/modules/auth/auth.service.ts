import bcrypt from "bcryptjs";
import { prisma } from "../../db/prisma";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || 'default_jwt_secret';

export class AuthService{
    static async Register(name:string ,email:string,password:string){
        const existing = await prisma.user.findUnique({where:{email}});
        if(existing){
            throw new Error("User already exists");
        }
        const  hashed = await bcrypt.hash(password,10);
        const user = await prisma.user.create({
            data:{
                name,
                email,
            password:hashed}
        })
        const token = jwt.sign({userId:user.id},JWT_SECRET,{expiresIn:'7d'});
        return {user,token};

    }

    static async Login(email:string,password:string){
        const user = await prisma.user.findUnique({where:{email}});
        if(!user){
            throw new Error("Invalid email or password");
        }
        const isValid = await bcrypt.compare(password,user.password);
        if(!isValid){
            throw new Error("Invalid email or password");
        }
        const token = jwt.sign({userId:user.id},JWT_SECRET,{expiresIn:'7d'});
        return {user,token};
    }
}

