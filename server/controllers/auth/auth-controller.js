

const bcrypt =require('bcrypt');
const jwt = require('jsonwebtoken');
const User =require('../../models/User')



// register 

const registerUser = async( req, res )=>{
    const {userName,email,password}= req.body ;

    try {
        const checkUser= await User.findOne({email});
        if (checkUser) return res.json({success : false, message : 'user alreadxy exists with the same email'})

        const hashPassword = await bcrypt.hash(password,12);
        const newUser =new User ({
            userName, 
            email,
            password: hashPassword, 
        })

        await newUser.save()
        res.status(200).json({
            succes:true,
            message :"registration succesful"
        })

    } catch (e) {
        console.log(e);
        res.status(500).json({
            succes :false ,
            message : "some error occured",
        });
    }
};

//login

const loginUser = async (req, res)=>{
    const {email,password}= req.body ;
    
    try {

     const checkUser= await User.findOne({email})
     if (!checkUser) return res.json({
        success : false ,
        message : "User doesnt exist please register first"
     })

     const checkPasswordMatch = await bcrypt.compare(password, checkUser.password)
     if(!checkPasswordMatch) return res.json({
        success: false ,
        message : "Incorrect password Please try again ",
     })

     const token = jwt.sign(
        {
        id: checkUser._id,
         role: checkUser.role,
         email:checkUser.email,
         userName: checkUser.userName
     },
     'CLIENT_SECRET_KEY',
     { expiresIn : '7d'}
    )

    //  res.cookie('token', token , {httpOnly: true , secure :true}).json({
    //     success : true ,
    //     message : " Logged in Succesfully ",
    //     user : {
    //         email : checkUser.email,
    //         role : checkUser.role,
    //         id : checkUser._id,
    //         userName: checkUser.userName
    //     }
    //  })


      res.status(200).json({
        success : true ,
        message : " Logged in Succesfully ",
        token,
        user : 
        {
            email : checkUser.email,
            role : checkUser.role,
            id : checkUser._id,
            userName: checkUser.userName
        }
        
      })


    }catch (e) {
        console.log(e);
        res.status(500).json({
            succes :false ,
            message :" some error occured "
        });
    }
}

//  logout
 
const logoutUser = (req,res)=>{
    res.clearCookie('token').json({
        sucess : true,
        message :'Logged out Succesfully !'
    });
}

// auth middleware

// const authMiddleware = async(req,res,next)=>{
//     const token = req.cookies.token;
//     console.log('TOKEN IN MIDDLEWARE:', token);
//     if(!token) return res.status(401).json({
//             success : false ,
//             message : "Unautorized user !"
//         })

//         try{
//             const decoded = jwt.verify(token, 'CLIENT_SECRET_KEY')
//              console.log('DECODED:', decoded);   
//                 req.user= decoded;
//                 next ()
//         }
//         catch(error){
//             console.log('JWT ERROR:', error.message); 
//             res.status(401).json({
//                 success: false,
//                 message:' Unauthorized User'
//             })

//         }
    
// }


const authMiddleware = async(req,res,next)=>{
    const  authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];
    console.log('TOKEN IN MIDDLEWARE:', token);
    if(!token) return res.status(401).json({
            success : false ,
            message : "Unautorized user !"
        })

        try{
            const decoded = jwt.verify(token, 'CLIENT_SECRET_KEY')
             console.log('DECODED:', decoded);   
                req.user= decoded;
                next ()
        }
        catch(error){
            console.log('JWT ERROR:', error.message); 
            res.status(401).json({
                success: false,
                message:' Unauthorized User'
            })

        }
    
}

module.exports = {registerUser,loginUser,logoutUser,authMiddleware};








// const bcrypt = require('bcrypt');
// const jwt = require('jsonwebtoken');
// const User = require('../../models/User');

// // REGISTER USER
// const registerUser = async (req, res) => {
//   try {
//     const { userName, email, password } = req.body;

//     // 1️⃣ Validate incoming data
//     if (!userName || !email || !password) {
//       return res.status(400).json({
//         success: false,
//         message: 'All fields (userName, email, password) are required',
//       });
//     }

//     // 2️⃣ Check for existing user
//     const existingUser = await User.findOne({
//       $or: [{ email }, { userName }],
//     });

//     if (existingUser) {
//       return res.status(400).json({
//         success: false,
//         message: 'User already exists with this email or username',
//       });
//     }

//     // 3️⃣ Hash password
//     const hashedPassword = await bcrypt.hash(password, 12);

//     // 4️⃣ Save user to DB
//     const newUser = new User({
//       userName,
//       email,
//       password: hashedPassword,
//     });

//     await newUser.save();

//     // 5️⃣ Respond to client
//     res.status(201).json({
//       success: true,
//       message: 'Registration successful',
//     });
//   } catch (error) {
//     console.error('Registration error:', error);
//     res.status(500).json({
//       success: false,
//       message: error.message || 'Server error',
//     });
//   }
// };

// module.exports = { registerUser };
