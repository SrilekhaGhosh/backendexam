
 export const  hasToken = async (req, res,next) => {
    try {
   
    const authHeader = req.headers.authorization

    if (!authHeader || !authHeader.startsWith("Bearer")) {
        return res.status(400).json({
            success: false,
            messege: "invalid token",
            user,

        })
    }
    else {
        const token = authHeader.split(" ")[1]
        jwt.verify(token, process.env.secretKey, async (err, decoded) => {
            if (err) {
                if (err.name === "TokenExpiredError") {
                    return res.status(500).json({
                        success: false,
                        messege: "token expired"

                    })
                }
                return res.status(500).json({
                    success: false,
                    messege: "verifincation failed"

                })

            }
            else {
                const {id}=decoded
                const user=await userSchema.findById(id)
                if(!user){
                  return res.status(500).json({
                    success: false,
                    messege: "user not found"

                })
  
                }

               req.userId=id
               next()
                }
            })
                
        }
            
    } catch (error) {
        return res.status(500).json({
                    success: false,
                    messege: "could not acccess"

                })
    }
}