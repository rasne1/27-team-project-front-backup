import { useState, useEffect, useCallback } from "react";
import style from "../../css/Dashboard.module.css";
import { adminSkillTrendFetch } from "../../../../https/dashboard/adminDashboardFetch";

export const AnonymousDashboard = () => {
  const [skillTrend, setSkillTrend] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadTrend = useCallback(async () => {
    setLoading(true);
    const res = await adminSkillTrendFetch();
    setSkillTrend(res);
    setLoading(false);
  }, []);

  useEffect(() => {
    loadTrend();
  }, [loadTrend]);

  const top3Trend = skillTrend?.trendList?.slice(0, 3) ?? [];

  return (
    <div className={style.dashWrap}>
      <div className={style.col}>
        <span className={style.colTitle}>SPS 플랫폼</span>

        <div className={style.infoSection}>
          <p className={style.infoSectionTitle}>무엇을 제공하나요?</p>
          <hr className={style.infoSectionDivider} />
          <div className={style.featureList}>
            <div className={style.featureItem}>
              <span className={style.featureDot} />
              <div className={style.featureContent}>
                <p className={style.featureTitle}>AI 역량 분석</p>
                <p className={style.featureDesc}>
                  내 스킬을 등록하면 AI가 강점과 약점을 분석해드립니다.
                </p>
              </div>
            </div>
            <div className={style.featureItem}>
              <span className={style.featureDot} />
              <div className={style.featureContent}>
                <p className={style.featureTitle}>맞춤 강의 추천</p>
                <p className={style.featureDesc}>
                  현재 스킬 수준에 맞는 강의를 AI가 직접 추천해드립니다.
                </p>
              </div>
            </div>
            <div className={style.featureItem}>
              <span className={style.featureDot} />
              <div className={style.featureContent}>
                <p className={style.featureTitle}>글로벌 기술 트렌드</p>
                <p className={style.featureDesc}>
                  주목받는 최신 기술 동향을 확인할 수 있습니다.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className={style.infoSection}>
          <p className={style.infoSectionTitle}>
            플랫폼 인기 스킬 Top 3
            {skillTrend?.generatedAt && (
              <span className={style.generatedAt}>
                &nbsp;· {skillTrend.generatedAt}
              </span>
            )}
          </p>
          <hr className={style.infoSectionDivider} />
          {loading ? (
            <p className={style.emptyText}>불러오는 중...</p>
          ) : top3Trend.length > 0 ? (
            top3Trend.map((item, idx) => (
              <div key={idx} className={style.trendItem}>
                <div className={style.trendInfo}>
                  <span className={style.trendRankBadge}>{idx + 1}</span>
                  <span className={style.trendName}>{item.skillName}</span>
                </div>
                <p className={style.trendMeta}>
                  보유자 {item.userCount}명 &nbsp;·&nbsp; 평균 {item.avgUseYear}
                  년
                </p>
                <div className={style.trendBarWrap}>
                  <div
                    className={style.trendBar}
                    style={{ width: `${Math.min(item.userCount * 20, 100)}%` }}
                  />
                </div>
              </div>
            ))
          ) : (
            <p className={style.emptyText}>데이터가 없습니다.</p>
          )}
        </div>
      </div>

      <div className={style.col}>
        <span className={style.colTitle}>시작하기</span>

        <div className={style.infoSection}>
          <p className={style.infoSectionTitle}>나만의 분석 받기</p>
          <hr className={style.infoSectionDivider} />
          <p className={style.weaknessText}>
            로그인하면 AI가 분석한 나만의 역량 리포트, 맞춤 강의 추천, 글로벌
            트렌드를 확인할 수 있습니다.
          </p>
        </div>
      </div>
    </div>
  );
};
