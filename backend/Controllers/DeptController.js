import Department from "../Models/DeptSchema.js";

// create Departmet
export const createDepartment = async (req, res) => {
  try {
    const { departmentId, departmentName, active } = req.body;
    console.log("nahi aa raha ", { departmentId, departmentName });

    if (!departmentId || !departmentName) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    const existDept = await Department.findOne({ departmentId });
    if (existDept) {
      return res.status(401).json({
        success: false,
        message: "Department already exists",
      });
    }

    const department = await Department.create({
      departmentId,
      departmentName,
      active,
    });
    return res.status(200).json({
      success: true,
      message: "Department Create Successfully",
      data: department,
    });
  } catch (error) {
    return res.status(500).json({
      success: "false",
      message: "Internal Server Error",
    });
  }
};

// get All Department

export const GetAllDepartment = async (req, res) => {
  try {
    const departments = await Department.find().sort({ createdAt: -1 });
    return res.status(200).json({
      success: true,
      data: departments,
    });
  } catch (error) {
    return res.status(500).json({
      success: "false",
      message: "Internal Server Error",
    });
  }
};

// update department
export const updateDepartment = async (req, res) => {
  try {
    const { id } = req.params;
    const { departmentId, departmentName, active } = req.body;
    const updatedData = await Department.findByIdAndUpdate(
      id,
      { departmentId, departmentName, active },
      {
        new: true,
        runValidators: true,
      }
    );
    return res.status(200).json({
      success: true,
      message: "Department updated successfully",
      data: updatedData,
    });
  } catch (error) {
    return res.status(500).json({
      success: "false",
      message: "Internal Server Error",
    });
  }
};

// get single department by id
export const getDepartmentById = async (req, res) => {
  try {
    const { id } = req.params;

    const department = await Department.findById(id);

    if (!department) {
      return res.status(404).json({
        success: false,
        message: "Department not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: department,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

// delete department
export const deleteDept = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedDept = await Department.findByIdAndDelete(id);

    return res.status(200).json({
      success: true,
      message: "Department deleted successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};
