import Employee from "../Models/EmpSchema.js";
import cloudinary from "../utilities/Cloudinary.js";
import getDataUri from "../utilities/dataUri.js";
import bcrypt from 'bcryptjs'
import { genrateToken } from "../utilities/GenrateToken.js";

// create employee
export const createEmp = async(req,res)=>{
    try {
        const { 
          empId,
          salary,
            fname,
            lname,
            department,
            shift,
            email,
            phone,
            country,
            state,
            city,
            dob,
            doj,
        
            address,
            password,
            cpassword,
          
            active} = req.body;

            const photoFile = req.files?.photo?.[0]
            const docFile = req.files?.document?.[0]

             // Basic validation
          if (!empId || !fname || !lname || !department || !email || !password || !cpassword) {
           return res.status(400).json({
          success: false,
          message: "Please fill all required fields",
        });
           }
           const exitEmp = await Employee.findOne({email})
           if(exitEmp){
            return res.status(409).json({
              message:"Employee Already Exist",
              success:false
            })
           }
      if (password !== cpassword) {
        return res.status(400).json({
          success: false,
          message: "Passwords do not match",
        });
      }

      const hashedPassword = await bcrypt.hash(password,10)

      const existEmp = await Employee.findOne({email});
      if(existEmp){
        return res.status(409).json({
          success: false,
          message: "Employee with  Email already exists",
        });
      }
      
      let photo = {};
    let document = {};

      if(photoFile){
        const photoUri = getDataUri(photoFile);
        const photoUpload = await cloudinary.uploader.upload(photoUri.content,{
          folder: "employees/photos", // optional but recommended
        })
        photo = {
          url: photoUpload.secure_url,
          public_id: photoUpload.public_id,
        };
      }

      if(docFile){
         const docUri = getDataUri(docFile)
         const docUpload = await cloudinary.uploader.upload(docUri.content,
           {
          resource_type: "raw",
          folder: "employees/documents", // optional
        }
      );
        document = {
          url: docUpload.secure_url,
          public_id: docUpload.public_id,
        };
      }
       // Create new employee
    const employee = await Employee.create({
      empId,
      salary,
      fname,
      lname,
      department,
      shift,
      email,
      phone,
      country,
      state,
      city,
      dob,
      doj,
      photo,
      address,
      password:hashedPassword,
      active,
      document
    });
    return res.status(201).json({
      success: true,
      message: "Employee created successfully",
      data: employee,
    });

      

    } catch (error) {
      console.log(error)
       return res.status(500).json({
        success:false,
        message:"Internal Server Error"
       
       }) 
    }
}

// login employee
export const loginEmp = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "All fields are required"
      });
    }

    const exitEmp = await Employee.findOne({ email }).populate([
      { path: "department" },
      { path: "shift" }
    ]);

    // Employee check
    if (!exitEmp) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password"
      });
    }

    // Active employee check
    if (exitEmp.active === false) {
      return res.status(403).json({
        success: false,
        message: "Your account is inactive. Contact HR."
      });
    }

    // Password check
    const isPasswordMatch = await bcrypt.compare(
      password,
      exitEmp.password
    );

    if (!isPasswordMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password"
      });
    }

    // Remove password
    exitEmp.password = undefined;

    // Generate token
    return genrateToken(
      res,
      exitEmp,
      `Welcome back ${exitEmp.fname} ${exitEmp.lname}`
    );

  } catch (error) {
    console.log("Employee Login Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error"
    });
  }
};


// logout employee
export const logout = async(req,res)=>{
  try {
      return res.status(200).cookie("token",'',{maxAge:0}).json({
        message: "Logout Successfully",
        success: true,
      })
  } catch (error) {
    console.log(error)
    return res.status(500).json({
     success:false,
     message:"Internal Server Error"
    })
  }
}

// get all Employees
  export const getAllEmployee = async(req,res)=>{
     try {
    const getAllEmployee = await Employee.find().sort({ createdAt: -1 }).populate([
      {path:"department"},
      {path:"shift"},
    ])
    return res.status(200).json({
     success:true,
     data:getAllEmployee 
    })
  } catch (error) {
    console.log(error)
    return res.status(500).json({
     success:false,
     message:"Internal Server Error"
    }) 
  }
 }

// get single employees
export const getSingleEmployee = async(req,res)=>{
    try {
      const { id } = req.params;
      const employee = await Employee.findById(id)
      if(!employee){
        return res.status(404).json({
          success:false,
          message:"Employee not founded"
        })
      }
     return res.status(200).json({
      success:true,
      data:employee
     })

    } catch (error) {
      console.log(error)
      return res.status(500).json({
       success:false,
       message:"Internal Server Error"
      }) 
    }
}

// update employee
export const updateEmployee = async(req,res)=>{
  try {
    const { id } = req.params;
    
    // Find the employee first
    const employee = await Employee.findById(id);
    if (!employee) {
      return res.status(404).json({ success: false, message: "Employee not found" });
    }

    const {
      empId,
      salary,
      fname,
      lname,
      department,
      shift,
      email,
      phone,
      country,
      state,
      city,
      dob,
      doj,
      password,
      cpassword,
      address,
      active        } = req.body;

       // Prepare update object
    const updateData = {
      empId,
      salary,
      fname,
      lname,
      department,
      shift,
      email,
      phone,
      country,
      state,
      city,
      dob,
      doj,
      address,
      active
    };
       

    
    if (password) {
    
      if (password !== cpassword) {
        return res.status(400).json({
          success: false,
          message: "Passwords do not match",
        });
      }
      const hashedPassword = await bcrypt.hash(password, 16);
      updateData.password = hashedPassword;
    }
    
  
// Update photo if a new file is uploaded
if (req.files?.photo?.length) {

  // Delete old photo from Cloudinary
  if (employee.photo?.public_id) {
    await cloudinary.uploader.destroy(employee.photo.public_id);
  }

  const photoFile = req.files.photo[0];

  const photoUri = getDataUri(photoFile);

  const photoUpload = await cloudinary.uploader.upload(
    photoUri.content,
    {
      folder: "employees/photos", // optional but recommended
    }
  );

  updateData.photo = {
    url: photoUpload.secure_url,
    public_id: photoUpload.public_id,
  };
}


// Update document if a new file is uploaded
if (req.files?.document?.length) {

  // Delete old document from Cloudinary
  if (employee.document?.public_id) {
    await cloudinary.uploader.destroy(
      employee.document.public_id,
      { resource_type: "raw" }
    );
  }

  const docFile = req.files.document[0];
  const docUri = getDataUri(docFile);

  const uploadedDoc = await cloudinary.uploader.upload(
    docUri.content,
    {
      resource_type: "raw",
      folder: "employees/documents", // optional
    }
  );

  updateData.document = {
    url: uploadedDoc.secure_url,
    public_id: uploadedDoc.public_id,
  };
}


   const updatedEmployee = await Employee.findByIdAndUpdate(
    id,
    updateData,
      {
        new: true,
        runValidators: true,
      }
    )
    return res.status(200).json({
      success: true,
      message: "Employee updated successfully",
      data: updatedEmployee,
    });

  } catch (error) {
    console.log(error)
    return res.status(500).json({
     success:false,
     message:"Internal Server Error"
    }) 
  }
}

// delete employee
export const deletedEmployee = async(req,res)=>{
  try {
    const { id } = req.params;
    const employee = await Employee.findById(id);
    if (!employee) {
      return res.status(404).json({
        success: false,
        message: "Employee not found",
      });
    }
     // 🔥 Delete photo from Cloudinary
     if (employee.photo?.public_id) {
      await cloudinary.uploader.destroy(employee.photo.public_id);
    }
      // 🔥 Delete document from Cloudinary
      if (employee.document?.public_id) {
        await cloudinary.uploader.destroy(
          employee.document.public_id,
          { resource_type: "raw" } // important for pdf/doc files
        );
      }
        // 🔥 Delete employee from DB
    await Employee.findByIdAndDelete(id);
    return res.status(200).json({
      success: true,
      message: "Employee deleted successfully",
    });


  } catch (error) {
    console.log(error)
    return res.status(500).json({
     success:false,
     message:"Internal Server Error"
    }) 
  }
}

// profile update
export const updateProfile = async(req,res)=>{
  try {
    const userId = req.id;

     const employee = await Employee.findById(userId)
     if(!employee){
      return res.status(404).json({
        message:"Employee Not Founded",
        success:false
      })
     }

     // Update photo if a new file is uploaded
if (req.files?.photo?.length) {

  // Delete old photo from Cloudinary
  if (employee.photo?.public_id) {
    await cloudinary.uploader.destroy(employee.photo.public_id);
  }

  const photoFile = req.files.photo[0];

  const photoUri = getDataUri(photoFile);

  const photoUpload = await cloudinary.uploader.upload(
    photoUri.content,
    {
      folder: "employees/photos", // optional but recommended
    }
  );

  employee.photo = {
    url: photoUpload.secure_url,
    public_id: photoUpload.public_id,
  };
}
await employee.save();
return res.status(200).json({
  message:"Profile Updated Successfully",
  success:true,
  user: employee,
})

  } catch (error) {
    console.log(error)
    return res.status(500).json({
     success:false,
     message:"Internal Server Error"
    }) 
  }
}

// get single employee for details
export const getDetailEmp = async(req,res)=>{
   try {
     const {id} = req.params;
     const employee = await Employee.findById(id)
     .populate([
      {path:"department"},
      {path:"shift"}
     ])
     if(!employee){
      return res.status(409).json({
        message:"Employee Not Found",
        success:false
      })
     };
     employee.password = undefined
    
     return res.status(201).json({
      success:true,
      data:employee
     })
   } catch (error) {
    console.log(error)
    return res.status(500).json({
     success:false,
     message:"Internal Server Error"
    }) 
   }
}