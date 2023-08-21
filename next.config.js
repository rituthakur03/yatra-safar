/** @type {import('next').NextConfig} */

const nextConfig = {
    env : {
         MONGO_URI :"mongodb+srv://ritu123:ritu123@cluster0.nenc682.mongodb.net/" , 
         TOKEN_SECRET : "RituThakur" , 
    }
}

module.exports = nextConfig
