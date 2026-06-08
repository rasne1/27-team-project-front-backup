import { useEffect, useState } from "react";
import { courseDetailFetch } from "../../../https/course/courseFetch";
import { useParams } from "react-router-dom";
import { CourseView } from "./CourseView";
import { CourseEdit } from "./CourseEdit";

export const CourseDetail = () => {
  const { courseId } = useParams();
  const [course, setCourse] = useState(null);
  const [isEdit, setIsEdit] = useState(false);

  useEffect(() => {
    const courseData = async () => {
      const result = await courseDetailFetch(courseId);
      setCourse(result);
    };
    courseData();
  }, [courseId]);

  if (!course) return <div>불러오는 중...</div>;

  return isEdit ? (
    <CourseEdit course={course} onCancel={() => setIsEdit(false)} />
  ) : (
    <CourseView course={course} onEdit={() => setIsEdit(true)} />
  );
};
