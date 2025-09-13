import connectToDB from "@/database";
import Blog from "@/models/blog";
import Joi from "joi";
import { NextResponse } from "next/server";

const EditNewBlog = Joi.object({
  title: Joi.string().required(),
  description: Joi.string().required(),
});
export async function PUT(req) {
  try {
    await connectToDB();

    const { searchParams } = new URL(req.url);
    const blogId = searchParams.get("id");
    if (!blogId) {
      return NextResponse.json(
        { success: false, message: "Blog id is required" },
        { status: 400 }
      );
    }

    const { title, description } = await req.json();

    // ✅ Validation আগে করা হচ্ছে
    const { error } = EditNewBlog.validate({ title, description });
    if (error) {
      return NextResponse.json(
        { success: false, message: error.details[0].message },
        { status: 400 }
      );
    }

    const updatedBlog = await Blog.findOneAndUpdate(
      { _id: blogId },
      { title, description },
      { new: true } // return updated doc
    );

    if (!updatedBlog) {
      return NextResponse.json(
        { success: false, message: "Blog not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Blog updated",
      data: updatedBlog,
    });
  } catch (err) {
    console.log(err);
    return NextResponse.json(
      { success: false, message: "Something went wrong" },
      { status: 500 }
    );
  }
}
