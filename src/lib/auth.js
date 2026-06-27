import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "better-auth/adapters/mongodb";

const client = new MongoClient(process.env.MONGODB_URL);
const db = client.db(process.env.AUTH_BD_NAME);

export const auth = betterAuth({
  emailAndPassword: { 
    enabled: true, 
  },
  user:{
    additionalFields:{
      role:{
        defaultValue:"founder"//Founder//Collaborator//admin
      },
      plan:{
        defaultValue:"free"   //free,pro
      }
    }

  },
  database: mongodbAdapter(db, {
    client
  }),
  socialProviders:{
    google:{
      clientId:process.env.Client_ID,
      clientSecret:process.env.Client_secret,
    },
   
  }
});