"use client";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import toast, { Toaster } from "react-hot-toast";
import { Navbar } from "@/components/shared/navbar";
import { Footer } from "@/components/shared/footer";

const ContactSchema = Yup.object().shape({
  name: Yup.string().required("Name is required"),
  email: Yup.string().email("Invalid email").required("Email is required"),
  message: Yup.string().min(10, "Message must be at least 10 characters").required("Message is required"),
});

export default function ContactPage() {
  return (
    <main>
      <div className="bg-gray-50 py-12 px-6 lg:px-8">

        <Toaster position="top-right" />

        <div className="max-w-3xl mx-auto">
          <h1 className="text-5xl text-primary font-bold text-center mb-4">Get in touch!</h1>
          <p className="text-gray-600 mb-8 text-center text-xl">
            Got a question or just want <br />to say hello? Go ahead.
          </p>

          <Formik
            initialValues={{ name: "", email: "", message: "" }}
            validationSchema={ContactSchema}
            onSubmit={async (values, { resetForm }) => {
              try {
                const res = await fetch("/api/contact", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify(values),
                });

                if (!res.ok) throw new Error("Network response was not ok");

                toast.success("Message sent successfully!");
                resetForm();
              } catch (error) {
                toast.error("Failed to send message");
              }
            }}
          >
            {({ isSubmitting }) => (
              <Form className="bg-white shadow-lg rounded-xl p-8 space-y-6">
                <div className="flex lg:flex-row flex-col gap-4 w-full justify-between">
                  <div className="lg:w-[45%]">
                    <label className="mb-2 lg:text-lg font-medium text-gray-600">Your Name</label>

                    <Field
                      name="name"
                      type="text"
                      className="mt-1 text-lg  text-gray-600 font-medium pb-3 border-b border-b-gray-600 outline-none w-full  h-[40px]  focus:border-b-primary   sm:text-sm"
                    />
                    <ErrorMessage
                      name="name"
                      component="div"
                      className="text-primary text-sm mt-1"
                    />
                  </div>

                  <div className="lg:w-[45%]">
                    <label className="mb-2 lg:text-lg font-medium text-gray-600">Email</label>
                    <Field
                      name="email"
                      type="email"
                      className="mt-1 text-4xl pb-3 border-b border-b-gray-600 outline-none w-full  h-[40px]  focus:border-b-primary   sm:text-sm"
                    />
                    <ErrorMessage
                      name="email"
                      component="div"
                      className="text-red-500 text-sm mt-1"
                    />
                  </div>

                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Message</label>
                  <Field
                    as="textarea"
                    name="message"
                    rows={4}
                    className="mt-1 text-4xl pb-3 border-b border-b-gray-600 outline-none w-full focus:border-b-primary  sm:text-sm"
                  />
                  <ErrorMessage
                    name="message"
                    component="div"
                    className="text-red-500 text-sm mt-1"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex items-center justify-center w-fit mx-auto border border-opacity-0 rounded-lg bg-primary transition-all duration-500 ease-in-out px-4 py-2  text-white font-medium shadow  hover:bg-white hover:text-primary hover:border hover:border-primary hover:scale-110 hover:cursor-pointer"
                >
                  {isSubmitting ? "Sending..." : "Send Message"}
                </button>
              </Form>
            )}
          </Formik>
        </div>
      </div>
    </main>
  );
}
