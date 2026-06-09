import { useState, useEffect, useRef, useCallback } from "react";
import style from "../user-page/admin/css/AdminList.module.css";
import courseStyle from "./css/CourseMain.module.css";
import { useNavigate } from "react-router-dom";
import { Input } from "../template/Input.jsx";
import { GridTable } from "../template/GridTable.jsx";
import { courseSearchFetch } from "../../https/course/courseFetch";
import { usePaginationSearchParams } from "../user-page/hook/usePaginationSearchParams.js";

export const CourseMain = () => {
  const navigate = useNavigate();
  const {
    currentPage,
    pageSize,
    resetPage,
    handlePageChange,
    handlePageSizeChange,
  } = usePaginationSearchParams();

  const [courseList, setCourseList] = useState([]);
  const [paginationInfo, setPaginationInfo] = useState();
  const [isLoading, setIsLoading] = useState(false);

  const courseIdRef = useRef();
  const courseTitleRef = useRef();
  const startDateRef = useRef();
  const endDateRef = useRef();
  const createStartDateRef = useRef();
  const createEndDateRef = useRef();

  const fetchCourseData = useCallback(async (page, size) => {
    const searchRequestBody = {
      currentPage: page,
      pageSize: size,
      courseId: courseIdRef.current?.value || "",
      courseTitle: courseTitleRef.current?.value || "",
      courseStartDate: startDateRef.current?.value || "",
      courseEndDate: endDateRef.current?.value || "",
      createStartDate: createStartDateRef.current?.value || "",
      createEndDate: createEndDateRef.current?.value || "",
    };

    setIsLoading(true);

    try {
      const fetchResult = await courseSearchFetch(searchRequestBody);

      if (fetchResult.message) {
        alert(fetchResult.message);
        return;
      }
      setCourseList(fetchResult.result || []);
      setPaginationInfo(fetchResult.pagination || null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    console.log(
      "useEffect 호출됨 - currentPage:",
      currentPage,
      "pageSize:",
      pageSize,
    );
    fetchCourseData(currentPage, pageSize);
  }, [currentPage, pageSize, fetchCourseData]);

  const handleSearch = () => {
    if (isLoading) return;
    resetPage();
    fetchCourseData(1, pageSize);
  };

  const moveToCourseDetail = (courseId) => {
    const targetCourseId = courseId?.trim();
    if (!targetCourseId) return;
    navigate(`/course/${targetCourseId}`);
  };

  const mappedCourseList = courseList.map((course) => ({
    rnum: course.rnum,
    courseId: course.courseId,
    courseTitle: course.courseTitle,
    envCourseLevel: course.envCourseLevel?.envName || "-",
    courseTime: course.courseTime,
    courseStartDate: course.courseStartDate
      ? course.courseStartDate.split(" ")[0]
      : "-",
    courseEndDate: course.courseEndDate
      ? course.courseEndDate.split(" ")[0]
      : "-",
    createDate: course.createDate ? course.createDate.split(" ")[0] : "-",
  }));
  return (
    <div className={style.layout}>
      <div className={style.searchArea}>
        <div>
          <Input
            label="강의 아이디"
            id="courseId"
            placeholder="강의 아이디를 입력하세요."
            ref={courseIdRef}
            onEnter={handleSearch}
          />
          <Input
            label="강의명"
            id="courseTitle"
            placeholder="강의명을 입력하세요."
            ref={courseTitleRef}
            onEnter={handleSearch}
          />
        </div>
        <div>
          <Input
            label="강의 기간 (시작)"
            id="startDate"
            type="date"
            ref={startDateRef}
          />
          <Input
            label="강의 기간 (종료)"
            id="endDate"
            type="date"
            ref={endDateRef}
          />
        </div>
        <div>
          <Input
            label="등록일 (부터)"
            id="startDate"
            type="date"
            ref={createStartDateRef}
          />
          <Input
            label="등록일 (까지)"
            id="endDate"
            type="date"
            ref={createEndDateRef}
          />
        </div>
        <button
          type="button"
          className={`ok-btn ${style.okBtn}`}
          onClick={handleSearch}
          disabled={isLoading}
        >
          검색
        </button>
      </div>

      <div className={style.tableScrollArea}>
        <GridTable
          columns={[
            "순번",
            "강의 아이디",
            "강의명",
            "난이도",
            "강의 시간",
            "시작일",
            "종료일",
            "등록일",
          ]}
          totalCountUnit="개"
          data={mappedCourseList}
          paginationInfo={paginationInfo}
          totalCountLabel="강의"
          onPageChange={handlePageChange}
          onPageSizeChange={handlePageSizeChange}
          onRowClick={(_, rowIndex) =>
            moveToCourseDetail(courseList[rowIndex]?.courseId)
          }
        />
      </div>

      <div className={courseStyle.footer}>
        <div className={courseStyle.rightBtnArea}>
          <button onClick={() => navigate("/")}>메인으로</button>
          <button className="ok-btn" onClick={() => navigate("/course/create")}>
            강의 등록
          </button>
        </div>
      </div>
    </div>
  );
};
