import Admin from "../Models/admin/adminSchema.js";
import bcrypt from "bcryptjs";
import { genrateToken } from "../utilities/GenrateToken.js";
import getDataUri from "../utilities/dataUri.js";
import cloudinary from "../utilities/Cloudinary.js";


// create
export const createAdmin = async(req,res)=>{
  try {
    const {name,email,password} = req.body;
    if(!name || !email || !password ){
     return res.status(409).json({
         success:false,
         message:"Something is missing..."
     })
    };
    const existAdmin = await Admin.findOne({email})
    if( existAdmin){
     return res.status(409).json({
         success:false,
         message:"Admin Already Exist"
     })
    };
    
    const photoFile = req.files?.photo?.[0];
    let photo = {};
    if(photoFile){
      const photoUri = getDataUri(photoFile)
      const photoUpload = await cloudinary.uploader.upload(photoUri.content,{
        folder: "admin/photos", // optional but recommended
      })
      photo = {
        url : photoUpload.secure_url,
        public_id : photoUpload.public_id
      }
    }


    const hashedPassword = await bcrypt.hash(password,10)
    const admin = await Admin.create({
        name,
        email,
        password:hashedPassword,
        photo
    })
    admin.password = undefined;
    return res.status(201).json({
        message:"Admin Created Successfully...",
        success:true,
        data:admin
    })

  } catch (error) {
    console.log(error)
    return res.status(500).json({
     success:false,
     message:"Internal Server Error"
  })
}
}


// login admin
export const loginAdmin = async(req,res)=>{
  try {
    const {email,password} = req.body
    if(!email || !password){
      return res.status(409).json({
        message:"Something is missing",
        success:false
      })
    }

     // ✅ ONLY THIS EMAIL IS ADMIN
     if (email !== "lucky@example.com") {
      return res.status(401).json({
        success: false,
        message: "Not authorized as admin"
      })
    }

    let existAdmin = await Admin.findOne({email});
    if(!existAdmin){
      return res.status(409).json({
        message:"Invalid Email and Password",
        success:false
      })
    }
    const isMatch = await bcrypt.compare(password,existAdmin.password)
    if(!isMatch){
      return res.status(409).json({
        message:"Invalid Email and Password",
        success:false
      })
    }
    existAdmin.password = undefined
    genrateToken(res,existAdmin,`welcome Admin `)
 

  } catch (error) {
    console.log(error)
    return res.status(500).json({
     success:false,
     message:"Internal Server Error"
  })
  }
}


// logout 
export const logout = async(req,res)=>{
  try {
    return res.status(200).cookie("token","",{maxAge:0}).json({
      message:"logout Successfully...",
      success:true
    })
  } catch (error) {
    console.log(error)
    return res.status(500).json({
     success:false,
     message:"Internal Server Error"
  })
  }
}

// update 
export const updateProfile = async (req, res) => {
  try {
    const userId = req.id; // from auth middleware
    const { name } = req.body;

    const admin = await Admin.findById(userId);
    if (!admin) {
      return res.status(404).json({
        success: false,
        message: "Admin not found",
      });
    }

    const updateData = {};

    // Update name only if provided
    if (name) {
      updateData.name = name;
    }

    // 📸 Update photo
    if (req.files?.photo?.length) {

      // Delete old photo
      if (admin.photo?.public_id) {
        await cloudinary.uploader.destroy(admin.photo.public_id);
      }

      const photoFile = req.files.photo[0];
      const photoUri = getDataUri(photoFile);

      const photoUpload = await cloudinary.uploader.upload(
        photoUri.content,
        { folder: "admin/photos" }
      );

      updateData.photo = {
        url: photoUpload.secure_url,
        public_id: photoUpload.public_id,
      };
    }

    const updatedAdmin = await Admin.findByIdAndUpdate(
      userId,
      updateData,
      {
        new: true,
        runValidators: true,
      }
    ).select("-password");

    return res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      data: updatedAdmin,
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

