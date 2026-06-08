import { useState, useEffect, useCallback } from "react";
import style from "../../css/Dashboard.module.css";
import {
  userAiReportFetch,
  userAiReportRefresh,
} from "../../../../https/dashboard/userDashboardFetch";
import { Calendar } from "./Calendar";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { questionThunk } from "../../../../toolkit/slices/questionSlice";

export const UserDashboard = () => {
  const [aiReport, setAiReport] = useState(null);
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [alreadyAnalyzed, setAlreadyAnalyzed] = useState(false);
  const qnaList = useSelector((state) => state.question.questionUserInq) || [];
  const questionDispatcher = useDispatch();

  const loadReport = useCallback(async () => {
    setLoading(true);
    const res = await userAiReportFetch();
    setAiReport(res);
    setLoading(false);
  }, []);

  useEffect(() => {
    loadReport();
    questionDispatcher(questionThunk.userInqList());
  }, [loadReport, questionDispatcher]);

  const onClickRefresh = async () => {
    if (refreshing || alreadyAnalyzed) return;
    setRefreshing(true);
    try {
      const res = await userAiReportRefresh();
      if (res.status === 400) {
        setAlreadyAnalyzed(true);
        alert(res.result);
        return;
      }
      await loadReport();
    } catch (e) {
      console.error("AI 분석 실행 실패", e);
    } finally {
      setRefreshing(false);
    }
  };

  return (
    <div className={style.dashWrap}>
      <div className={style.col}>
        <div className={style.colTitleRow}>
          <span className={style.colTitle}>나의 역량 분석</span>
          <button
            className={style.refreshBtn}
            onClick={onClickRefresh}
            disabled={refreshing || alreadyAnalyzed}>
            {refreshing
              ? "분석 중..."
              : alreadyAnalyzed
                ? "오늘 분석 완료"
                : "분석 실행"}
          </button>
        </div>

        <div className={style.infoSection}>
          <p className={style.infoSectionTitle}>
            스킬 분석 및 학습 방향
            {aiReport?.generatedAt && (
              <span className={style.generatedAt}>
                &nbsp;· {aiReport.generatedAt}
              </span>
            )}
          </p>
          <hr className={style.infoSectionDivider} />
          <div className={style.weaknessText}>
            {loading
              ? "불러오는 중..."
              : aiReport?.skillAnalysis?.length > 0
                ? aiReport?.skillAnalysis?.map((skill, idx) => (
                    <div key={idx}>- {skill}</div>
                  ))
                : "분석 실행 버튼을 눌러주세요."}
          </div>
        </div>

        <div className={style.infoSection}>
          <p className={style.infoSectionTitle}>추천 강의</p>
          <hr className={style.infoSectionDivider} />
          {aiReport?.courseRecommendList?.length > 0 ? (
            aiReport.courseRecommendList.map((course, idx) => (
              <div key={idx} className={style.pkgItem}>
                <span className={style.pkgRank}>{idx + 1}</span>
                <div className={style.pkgContent}>
                  <p className={style.pkgName}>{course.courseTitle}</p>
                  <p className={style.pkgReason}>{course.reason}</p>
                </div>
              </div>
            ))
          ) : (
            <p className={style.emptyText}>분석 실행 버튼을 눌러주세요.</p>
          )}
        </div>

        <div className={style.infoSection}>
          <p className={style.infoSectionTitle}>글로벌 기술 트렌드 Top 3</p>
          <hr className={style.infoSectionDivider} />
          {aiReport?.trendList?.length > 0 ? (
            aiReport.trendList.map((item, idx) => (
              <div key={idx} className={style.trendItem}>
                <div className={style.trendInfo}>
                  <span className={style.trendRankBadge}>{idx + 1}</span>
                  <span className={style.trendName}>{item.techName}</span>
                </div>
                <p className={style.trendMeta}>{item.reason}</p>
              </div>
            ))
          ) : (
            <p className={style.emptyText}>분석 실행 버튼을 눌러주세요.</p>
          )}
        </div>
      </div>

      <div className={style.col}>
        <span className={style.colTitle}>나의 현황</span>

        <div className={style.infoSection}>
          <p className={style.infoSectionTitle}>참여 중인 설문</p>
          <hr className={style.infoSectionDivider} />
          <div className={style.placeholder}>추후 구성 예정</div>
        </div>

        <div className={style.infoSection}>
          <p className={style.infoSectionTitle}>
            최근 문의 내역
            <Link to="/question/inq" className={style.viewAllLink}>
              더보기 +
            </Link>
          </p>
          <hr className={style.infoSectionDivider} />
          <div className={style.placeholder}>
            {qnaList.length === 0 ? (
              "문의 내역이 없습니다."
            ) : (
              <div className={style.inqContainer}>
                {qnaList.slice(0, 3).map((inq) => (
                  <div key={inq.qnaId} className={style.inqItem}>
                    <span className={style.inqTitle}>{inq.qnaTitle}</span>
                    <span className={style.inqStatus}>
                      {inq.qnaState === "N" ? "답변 대기" : "답변 완료"}
                    </span>
                    <span className={style.inqDate}>{inq.qnaCreateDate}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <Calendar />
      </div>
    </div>
  );
};
