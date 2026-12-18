import { AppError } from "../utils/AppError";
import { User } from "../models/user";
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import { JWT_PASSWORD } from "../config/config";


type AuthInput = {
    email: unknown;
    password: unknown;
}
function normalizeEmail(email: unknown): string {
  if (typeof email !== "string") {
    throw new AppError("Email is required", 400);
  }

  const normalizedEmail = email.trim().toLowerCase();

  if ( !normalizedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
    throw new AppError("Enter a valid email address", 400);
  }

  if (normalizedEmail.length > 254) {
    throw new AppError("Email is too long", 400);
  }

  return normalizedEmail;
}

function validatePassword(password: unknown): string {
  if (typeof password !== "string" || !password) {
    throw new AppError("Password is required", 400);
  }

  if (Buffer.byteLength(password, "utf8") > 72) {
    throw new AppError(
      "Password exceeds the supported length",
      400
    );
  }

  return password;
}

export async function signin(input:AuthInput) {
          const email = normalizeEmail(input.email);
          const password = validatePassword(input.password);
        

            const user = await User.findOne({
              email: email.toLowerCase().trim(),
            }).select("+password");
        
            if (!user || !user.password) {
                throw new AppError("Invalid email or passwrod", 401)
            }
        
            const isPasswordValid = await bcrypt.compare(password, user.password);
        
            if (!isPasswordValid) {
                throw new AppError( "Invalid email or password", 401)
            }
        
            const token = jwt.sign(
              {
                id: user._id,
              },
              JWT_PASSWORD,
              {
                expiresIn: "7d"
              }
            );

        
            return {
                token,
                email: user.email
            }
}

export async function signup(input:AuthInput) {
    const email = normalizeEmail(input.email);
    const password = validatePassword(input.password);

    const existingUser = await User.findOne({email})
    if(existingUser){
        throw new AppError("Email already registered", 409)
    }
    const hashedPassword = await bcrypt.hash(password, 12);
    const name = email.replace(/@.*$/, "").replace(/\d/g, "") || "User";
    try {
        const user = await User.create({ name, email, password: hashedPassword });

        return { 
            email : user.email
        }
    } catch (error:any) {
        if (error?.code === 11000) {
          throw new AppError("Email already registered", 409)
        }
    
        throw error;
    }
    
}

