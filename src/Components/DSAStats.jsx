import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { FaCode, FaTrophy, FaCalendarAlt, FaFire, FaChartLine, FaCheckCircle, FaAward } from 'react-icons/fa';
import { SiLeetcode, SiGeeksforgeeks, SiCodechef, SiCodeforces } from 'react-icons/si';

const DSAStats = ({ codolioData }) => {
    const [activeGraphPlatform, setActiveGraphPlatform] = useState('leetcode');

    // --- DATA PROCESSING HOOKS ---
    const platformStats = useMemo(() => codolioData?.platformProfiles?.platformProfiles || [], [codolioData]);

    const aggregatedData = useMemo(() => {
        if (!platformStats.length) return null;

        // 1. Total Questions
        const totalQuestions = platformStats.reduce((sum, p) => sum + (p.totalQuestionStats?.totalQuestionCounts || 0), 0);

        // 2. Active Days (Merged Calendar)
        const fullCalendar = {};
        platformStats.forEach(p => {
            const cal = p.dailyActivityStatsResponse?.submissionCalendar || {};
            Object.keys(cal).forEach(ts => {
                fullCalendar[ts] = (fullCalendar[ts] || 0) + cal[ts];
            });
        });
        const totalActiveDays = Object.keys(fullCalendar).length;

        // 3. Contests Combined
        const allContests = [];
        platformStats.forEach(p => {
            const contests = p.contestActivityStats?.contestActivityList || [];
            contests.forEach(c => allContests.push({ ...c, platform: p.platform }));
        });
        const totalContests = allContests.length;

        // 4. Difficulty Breakdown (LeetCode)
        const leetcodeProfile = platformStats.find(p => p.platform === 'leetcode') || {};
        const lcStats = leetcodeProfile.totalQuestionStats || {};
        const diffStats = {
            easy: lcStats.easyQuestionCounts || 0,
            medium: lcStats.mediumQuestionCounts || 0,
            hard: lcStats.hardQuestionCounts || 0,
            total: lcStats.totalQuestionCounts || 0
        };

        // 5. Topic Analysis (Merged)
        const topics = {};
        platformStats.forEach(p => {
            const dist = p.topicAnalysisStats?.topicWiseDistribution || {};
            Object.entries(dist).forEach(([topic, count]) => {
                topics[topic] = (topics[topic] || 0) + count;
            });
        });
        const sortedTopics = Object.entries(topics)
            .sort((a, b) => b[1] - a[1])
            .slice(0, 10);

        // 6. Rating Graph Data (Filtered by Active Platform)
        const activePlatformHistory = allContests
            .filter(c => c.platform === activeGraphPlatform)
            .sort((a, b) => a.contestDate - b.contestDate)
            .map(c => ({
                rating: c.rating,
                date: new Date(c.contestDate * 1000).toLocaleDateString('en-US', { month: 'short', year: '2-digit' }),
                platform: c.platform,
                name: c.contestName
            }))
            .slice(-10); // Show last 10 contests

        // 7. Badges
        const allBadges = [];
        platformStats.forEach(p => {
            const badges = p.badgeStats?.badgeList || [];
            badges.forEach(b => allBadges.push(b));
        });

        return {
            totalQuestions,
            totalActiveDays,
            totalContests,
            diffStats,
            sortedTopics,
            ratingHistory: activePlatformHistory,
            allBadges,
            fullCalendar,
            platforms: platformStats
        };
    }, [platformStats, activeGraphPlatform]);

    if (!aggregatedData) return null;

    return (
        <div className="space-y-8 md:space-y-12">
            {/* Header / Intro */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                    <div className="p-3 bg-theme-text/5 rounded-2xl border border-theme-text/25">
                        <FaCode className="text-3xl text-theme-accent" />
                    </div>
                    <div>
                        <h3 className="text-2xl text-theme-text font-['Montserrat'] font-bold">DSA
                            <span className="text-theme-accent"> Dashboard</span></h3>
                        <p className="text-theme-text/60 text-sm">Real-time competitive programming analytics</p>
                    </div>
                </div>
            </div>

            {/* TOP ROW: Summary Stats & Heatmap */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-6">
                {/* Score Cards */}
                <div className="lg:col-span-4 h-full grid grid-cols-2 lg:flex lg:flex-col gap-4 md:gap-6">
                    <motion.div
                        className="bg-gradient-to-br from-theme-bg to-theme-surface p-4 sm:p-6 md:p-8 rounded-[2rem] border border-theme-text/25 hover:border-theme-accent/60 hover:shadow-[0_0_25px_var(--accent-glow-sm)] flex flex-col items-center justify-center text-center group transition-all"
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                    >
                        <p className="text-theme-text/75 text-sm font-semibold uppercase tracking-widest mb-4">Total Questions</p>
                        <h4 className="text-4xl sm:text-5xl md:text-7xl font-bold text-theme-text font-['Montserrat'] group-hover:text-theme-accent transition-colors">
                            {aggregatedData.totalQuestions}
                        </h4>
                    </motion.div>
                    <motion.div
                        className="bg-gradient-to-br from-theme-bg to-theme-surface p-4 sm:p-6 md:p-8 rounded-[2rem] border border-theme-text/25 hover:border-theme-accent/60 hover:shadow-[0_0_25px_var(--accent-glow-sm)] flex flex-col items-center justify-center text-center group transition-all"
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                    >
                        <p className="text-theme-text/75 text-sm font-semibold uppercase tracking-widest mb-4">Total Active Days</p>
                        <h4 className="text-4xl sm:text-5xl md:text-7xl font-bold text-theme-text font-['Montserrat'] group-hover:text-theme-accent transition-colors">
                            {aggregatedData.totalActiveDays}
                        </h4>
                    </motion.div>
                </div>

                {/* Heatmap Section */}
                <motion.div
                    className="lg:col-span-8 bg-theme-bg p-4 sm:p-6 md:p-8 rounded-[2rem] md:rounded-[2.5rem] border border-theme-text/25 overflow-hidden flex flex-col"
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                >
                    <div className="flex items-center justify-between mb-4 md:mb-8 flex-wrap gap-2">
                        <div>
                            <h4 className="text-xl font-bold text-theme-accent font-['Montserrat']">Consistency Heatmap</h4>
                            <p className="text-theme-text/60 text-xs mt-1 lowercase">daily submissions over the past months</p>
                        </div>
                        <div className="flex items-center gap-2 text-xs text-theme-text/75">
                            <span>Less</span>
                            <div className="flex gap-1">
                                {[1, 2, 3, 4, 5].map(i => (
                                    <div key={i} className={`w-3 h-3 rounded-sm ${i === 1 ? 'bg-theme-text/10' : i === 2 ? 'bg-theme-accent/25' : i === 3 ? 'bg-theme-accent/50' : i === 4 ? 'bg-theme-accent/75' : 'bg-theme-accent'}`} />
                                ))}
                            </div>
                            <span>More</span>
                        </div>
                    </div>
                    <div className="flex-1 flex overflow-x-auto pb-4 custom-scrollbar gap-8">
                        {(() => {
                            const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
                            const now = new Date();
                            const monthBlocks = [];

                            for (let i = 8; i >= 0; i--) { // Show last 9 months for better fits
                                const d = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - i, 1));
                                const monthName = months[d.getUTCMonth()];
                                const year = d.getUTCFullYear();

                                // Days in this month
                                const daysInMonth = new Date(year, d.getUTCMonth() + 1, 0).getDate();
                                const startDay = d.getUTCDay(); // 0 (Sun) to 6 (Sat)

                                const weeks = [];
                                let currentWeek = Array(7).fill(null);

                                // Fill first week padding
                                // Note: We align days 0-6 (Sun-Sat)
                                for (let day = 1; day <= daysInMonth; day++) {
                                    const date = new Date(Date.UTC(year, d.getUTCMonth(), day));
                                    const dayOfWeek = date.getUTCDay();
                                    const ts = Math.floor(date.getTime() / 1000).toString();
                                    const count = aggregatedData.fullCalendar[ts] || 0;

                                    let intensity = 0;
                                    if (count > 0) intensity = 1;
                                    if (count > 2) intensity = 2;
                                    if (count > 5) intensity = 3;
                                    if (count > 10) intensity = 4;

                                    currentWeek[dayOfWeek] = { count, intensity, date: date.toUTCString().split(' ').slice(0, 4).join(' ') };

                                    if (dayOfWeek === 6 || day === daysInMonth) {
                                        weeks.push(currentWeek);
                                        currentWeek = Array(7).fill(null);
                                    }
                                }

                                monthBlocks.push({ monthName, weeks });
                            }

                            return monthBlocks.map((block, i) => (
                                <div key={i} className="flex flex-col gap-3 shrink-0">
                                    <div className="flex gap-1">
                                        {block.weeks.map((week, j) => (
                                            <div key={j} className="flex flex-col gap-1">
                                                {week.map((day, k) => {
                                                    if (!day) return <div key={k} className="w-3.5 h-3.5 rounded-[3px] bg-transparent" />;
                                                    const colors = ['bg-theme-text/10', 'bg-theme-accent/25', 'bg-theme-accent/50', 'bg-theme-accent/75', 'bg-theme-accent'];
                                                    return (
                                                        <div
                                                            key={k}
                                                            className={`w-3.5 h-3.5 rounded-[3px] ${colors[day.intensity]} transition-all duration-300 hover:scale-125 cursor-help border border-theme-text/10 hover:border-theme-accent`}
                                                            title={`${day.count} submissons on ${day.date}`}
                                                        />
                                                    );
                                                })}
                                            </div>
                                        ))}
                                    </div>
                                    <span className="text-[10px] text-theme-text/60 font-mono text-center border-t border-theme-text/10 pt-2">{block.monthName}</span>
                                </div>
                            ));
                        })()}
                    </div>
                </motion.div>
            </div>

            {/* MIDDLE ROW: Contests & Rating Graph */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-8">
                {/* Total Contests Overview */}
                <motion.div
                    className="bg-theme-bg p-5 sm:p-7 md:p-10 rounded-[2rem] md:rounded-[2.5rem] border border-theme-text/25"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <h4 className="text-xl md:text-2xl font-bold text-theme-accent font-['Montserrat'] mb-5 md:mb-8">Contest Overview</h4>
                    <div className="flex items-center gap-6 md:gap-12">
                        <div className="text-center">
                            <span className="text-5xl sm:text-7xl md:text-8xl font-black text-theme-accent font-['Montserrat'] leading-none">
                                {aggregatedData.totalContests}
                            </span>
                            <p className="text-theme-text/60 uppercase tracking-tighter text-sm mt-2">Contests Done</p>
                        </div>
                        <div className="flex-1 space-y-4">
                            {aggregatedData.platforms.map((p, idx) => {
                                const count = p.contestActivityStats?.contestActivityList?.length || 0;
                                if (count === 0) return null;
                                const isActive = activeGraphPlatform === p.platform;
                                const hasContests = p.contestActivityStats?.contestActivityList?.length > 0;

                                return (
                                    <button
                                        key={idx}
                                        onClick={() => hasContests && setActiveGraphPlatform(p.platform)}
                                        className={`w-full flex items-center justify-between p-4 rounded-2xl border transition-all duration-300 ${isActive
                                            ? 'bg-theme-accent/15 border-theme-accent shadow-[0_0_20px_var(--accent-glow-sm)]'
                                            : hasContests
                                                ? 'bg-theme-text/[0.03] border-theme-text/15 hover:border-theme-accent/45 cursor-pointer'
                                                : 'bg-theme-text/[0.01] border-transparent opacity-50 cursor-not-allowed'
                                            }`}
                                    >
                                        <div className="flex items-center gap-3">
                                            {p.platform === 'leetcode' && <SiLeetcode className={isActive ? 'text-theme-accent' : 'text-theme-text/70'} />}
                                            {p.platform === 'codechef' && <SiCodechef className={isActive ? 'text-theme-accent' : 'text-theme-text/70'} />}
                                            {p.platform === 'codeforces' && <SiCodeforces className={isActive ? 'text-theme-accent' : 'text-theme-text/70'} />}
                                            <span className={`font-bold capitalize text-sm transition-colors ${isActive ? 'text-theme-text' : 'text-theme-text/70'}`}>{p.platform}</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className={`font-mono font-bold text-lg ${isActive ? 'text-theme-accent' : 'text-theme-text'}`}>{count}</span>
                                            {isActive && <motion.div layoutId="activeDot" className="w-1.5 h-1.5 rounded-full bg-theme-accent" />}
                                        </div>
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                </motion.div>

                {/* Rating Graph (SVG) */}
                <motion.div
                    className="bg-theme-bg p-5 sm:p-7 md:p-10 rounded-[2rem] md:rounded-[2.5rem] border border-theme-text/25 flex flex-col"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                >
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between mb-5 md:mb-8 gap-3">
                        <div>
                            <h4 className="text-xl md:text-2xl font-bold text-theme-accent font-['Montserrat']">Rating History</h4>
                            <p className="text-theme-text/60 text-sm mt-1">performance across last 10 contests</p>
                        </div>
                        <div className="flex flex-wrap items-center gap-2 sm:gap-4">
                            <div className={`flex items-center gap-1.5 text-xs transition-colors ${activeGraphPlatform === 'leetcode' ? 'text-theme-accent' : 'text-theme-text/50'}`}>
                                <div className={`w-2 h-2 rounded-full ${activeGraphPlatform === 'leetcode' ? 'bg-theme-accent' : 'bg-theme-text/25'}`} /> LeetCode
                            </div>
                            <div className={`flex items-center gap-1.5 text-xs transition-colors ${activeGraphPlatform === 'codechef' ? 'text-theme-accent' : 'text-theme-text/50'}`}>
                                <div className={`w-2 h-2 rounded-full ${activeGraphPlatform === 'codechef' ? 'bg-theme-accent' : 'bg-theme-text/25'}`} /> CodeChef
                            </div>
                            <div className={`flex items-center gap-1.5 text-xs transition-colors ${activeGraphPlatform === 'codeforces' ? 'text-theme-accent' : 'text-theme-text/50'}`}>
                                <div className={`w-2 h-2 rounded-full ${activeGraphPlatform === 'codeforces' ? 'bg-theme-accent' : 'bg-theme-text/25'}`} /> Codeforces
                            </div>
                        </div>
                    </div>

                    <div className="flex-1 w-full flex items-center justify-center">
                        {aggregatedData.ratingHistory.length > 1 ? (
                            <svg className="w-full h-48 overflow-visible" viewBox="0 0 1000 200">
                                {/* SVG PATH GENERATION LOGIC */}
                                {(() => {
                                    const ratings = aggregatedData.ratingHistory.map(h => h.rating);
                                    let min = Math.min(...ratings);
                                    let max = Math.max(...ratings);

                                    // Add some padding to the range
                                    const padding = (max - min) * 0.2 || 100;
                                    min = Math.max(0, min - padding);
                                    max = max + padding;

                                    const range = max - min;
                                    const points = aggregatedData.ratingHistory.map((h, i) => {
                                        const x = (i / (aggregatedData.ratingHistory.length - 1)) * 1000;
                                        const y = 200 - ((h.rating - min) / range) * 160;
                                        return { x, y, rating: h.rating, date: h.date };
                                    });

                                    const pathData = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
                                    const areaData = `${pathData} L 1000 200 L 0 200 Z`;

                                    return (
                                        <>
                                            {/* Area Fill */}
                                            <path d={areaData} fill="url(#gradient)" opacity="0.18" />
                                            <defs>
                                                <linearGradient id="gradient" x1="0" y1="0" x2="0" y2="1">
                                                    <stop offset="0%" stopColor="var(--accent-color)" />
                                                    <stop offset="100%" stopColor="transparent" />
                                                </linearGradient>
                                            </defs>

                                            {/* Line */}
                                            <motion.path
                                                key={activeGraphPlatform}
                                                d={pathData}
                                                fill="transparent"
                                                stroke="var(--accent-color)"
                                                strokeWidth="4"
                                                initial={{ pathLength: 0 }}
                                                animate={{ pathLength: 1 }}
                                                transition={{ duration: 1, ease: "easeInOut" }}
                                            />

                                            {/* Points */}
                                            {points.map((p, i) => (
                                                <g key={i}>
                                                    <circle cx={p.x} cy={p.y} r="5" fill="var(--accent-color)" />
                                                    <text x={p.x} y={p.y - 15} textAnchor="middle" fill="var(--text-color)" fontSize="10" className="font-mono">{p.rating}</text>
                                                    <text x={p.x} y={200} textAnchor="middle" fill="color-mix(in srgb, var(--text-color) 65%, transparent)" fontSize="10" className="font-mono">{p.date}</text>
                                                </g>
                                            ))}
                                        </>
                                    );
                                })()}
                            </svg>
                        ) : (
                            <div className="h-48 flex flex-col items-center justify-center text-theme-text/60 border border-dashed border-theme-text/15 rounded-3xl w-full">
                                <FaChartLine className="text-3xl mb-2 opacity-30 text-theme-accent" />
                                <p className="text-sm">Not enough contest history for {activeGraphPlatform}</p>
                            </div>
                        )}
                    </div>
                </motion.div>
            </div>

            {/* LOWER ROW: Topic Analysis & Progress Donuts */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-8">
                {/* Topic Analysis Bar Chart */}
                <motion.div
                    className="lg:col-span-8 bg-theme-bg p-5 sm:p-7 md:p-10 rounded-[2rem] md:rounded-[2.5rem] border border-theme-text/25"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                >
                    <h4 className="text-xl md:text-2xl font-bold text-theme-accent font-['Montserrat'] mb-5 md:mb-8">DSA Topic Analysis</h4>
                    <div className="space-y-4">
                        {aggregatedData.sortedTopics.map(([topic, count], idx) => {
                            const maxCount = aggregatedData.sortedTopics[0][1];
                            const width = (count / maxCount) * 100;
                            return (
                                <div key={idx} className="space-y-1.5 group">
                                    <div className="flex justify-between text-xs mb-1">
                                        <span className="text-theme-text/75 group-hover:text-theme-text transition-colors uppercase font-bold tracking-tighter">{topic}</span>
                                        <span className="text-theme-accent font-mono group-hover:scale-110 transition-transform">{count}</span>
                                    </div>
                                    <div className="h-2 bg-theme-text/10 rounded-full overflow-hidden">
                                        <motion.div
                                            className="h-full bg-theme-accent"
                                            initial={{ width: 0 }}
                                            whileInView={{ width: `${width}%` }}
                                            transition={{ duration: 0.8, delay: idx * 0.05 }}
                                        />
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </motion.div>

                {/* Progress Donuts Column */}
                <div className="lg:col-span-4 flex flex-col gap-6">
                    <motion.div
                        className="bg-theme-bg p-5 sm:p-6 md:p-8 rounded-[2rem] md:rounded-[2.5rem] border border-theme-text/25 flex flex-col items-center flex-1"
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h4 className="text-lg font-bold text-theme-accent font-['Montserrat'] mb-6">Leetcode Breakdown</h4>
                        <div className="relative mb-6">
                            <svg className="w-36 h-36 -rotate-90">
                                <circle cx="72" cy="72" r="66" stroke="color-mix(in srgb, var(--text-color) 12%, transparent)" strokeWidth="10" fill="transparent" />
                                <circle
                                    cx="72" cy="72" r="66"
                                    stroke="var(--text-color)" strokeWidth="10" fill="transparent"
                                    strokeDasharray="414.7"
                                    strokeDashoffset={414.7 - (414.7 * (aggregatedData.diffStats.easy / aggregatedData.diffStats.total))}
                                    strokeLinecap="round"
                                />
                                <circle
                                    cx="72" cy="72" r="54"
                                    stroke="color-mix(in srgb, var(--accent-color) 65%, var(--bg-color))" strokeWidth="10" fill="transparent"
                                    strokeDasharray="339.3"
                                    strokeDashoffset={339.3 - (339.3 * (aggregatedData.diffStats.medium / aggregatedData.diffStats.total))}
                                    strokeLinecap="round"
                                />
                                <circle
                                    cx="72" cy="72" r="42"
                                    stroke="var(--accent-color)" strokeWidth="10" fill="transparent"
                                    strokeDasharray="263.9"
                                    strokeDashoffset={263.9 - (263.9 * (aggregatedData.diffStats.hard / aggregatedData.diffStats.total))}
                                    strokeLinecap="round"
                                />
                            </svg>
                            <div className="absolute inset-0 flex flex-col items-center justify-center">
                                <span className="text-3xl font-bold text-theme-text">{aggregatedData.diffStats.total}</span>
                                <span className="text-[10px] text-theme-text/60 uppercase">Solved</span>
                            </div>
                        </div>
                        <div className="grid grid-cols-3 gap-2 w-full text-center">
                            <div className="bg-theme-text/[0.03] p-2 rounded-xl border border-theme-text/20">
                                <div className="text-theme-text font-bold text-base">{aggregatedData.diffStats.easy}</div>
                                <div className="text-[9px] text-theme-text/60 uppercase font-bold">Easy</div>
                            </div>
                            <div className="bg-theme-text/[0.03] p-2 rounded-xl border border-theme-text/20">
                                <div className="text-theme-text/85 font-bold text-base">{aggregatedData.diffStats.medium}</div>
                                <div className="text-[9px] text-theme-text/60 uppercase font-bold">Medium</div>
                            </div>
                            <div className="bg-theme-text/[0.03] p-2 rounded-xl border border-theme-accent/45">
                                <div className="text-theme-accent font-bold text-base">{aggregatedData.diffStats.hard}</div>
                                <div className="text-[9px] text-theme-text/60 uppercase font-bold">Hard</div>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        className="bg-theme-bg p-4 sm:p-5 md:p-6 rounded-[2rem] md:rounded-[2.5rem] border border-theme-text/25 flex flex-col items-center flex-1"
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                    >
                        <h4 className="text-base font-bold text-theme-accent font-['Montserrat'] mb-4 flex items-center gap-2">
                            <FaAward className="text-theme-accent" /> Recent Awards
                        </h4>
                        <div className="flex flex-wrap justify-center gap-3">
                            {aggregatedData.allBadges.slice(0, 6).map((badge, idx) => (
                                <motion.div
                                    key={idx}
                                    className="w-12 h-12 rounded-xl bg-theme-text/5 border border-theme-text/25 hover:border-theme-accent/60 flex items-center justify-center p-2 group hover:scale-110 transition-all"
                                    title={badge.name}
                                >
                                    <img src={badge.icon} alt={badge.name} className="w-full h-full object-contain filter drop-shadow-[0_0_8px_var(--accent-glow-sm)]" />
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* BOTTOM: PLATFORM RANKINGS GRID */}
            <div>
                <h4 className="text-xl md:text-2xl font-bold text-theme-accent font-['Montserrat'] mb-5 md:mb-8 text-center uppercase tracking-widest">Platform Rankings</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8">
                    {aggregatedData.platforms.filter(p => p.platform !== 'geeksforgeeks').map((p, idx) => {
                        const user = p.userStats || {};
                        const colors = {
                            leetcode: 'border-theme-text/25 hover:border-theme-accent/60 text-theme-accent',
                            codechef: 'border-theme-text/25 hover:border-theme-accent/60 text-theme-accent',
                            codeforces: 'border-theme-text/25 hover:border-theme-accent/60 text-theme-accent'
                        }[p.platform] || 'border-theme-text/25 text-theme-accent';

                        const icon = {
                            leetcode: <SiLeetcode />,
                            codechef: <SiCodechef />,
                            codeforces: <SiCodeforces />
                        }[p.platform];

                        return (
                            <motion.div
                                key={idx}
                                className={`bg-theme-bg p-5 sm:p-6 md:p-8 rounded-[2rem] md:rounded-[3rem] border-2 ${colors} relative overflow-hidden group shadow-2xl hover:shadow-[0_0_30px_var(--accent-glow-sm)] transition-all`}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                            >
                                <div className="absolute -top-10 -right-10 text-9xl text-theme-text/[0.03] rotate-12 group-hover:rotate-0 transition-transform duration-700">
                                    {icon}
                                </div>

                                <div className="relative z-10">
                                    <div className="flex items-center gap-4 mb-6">
                                        <div className={`p-4 bg-theme-accent/10 border border-theme-accent/30 rounded-2xl text-3xl text-theme-accent group-hover:scale-110 transition-transform`}>
                                            {icon}
                                        </div>
                                        <div>
                                            <h5 className="text-xl font-bold text-theme-text capitalize">{p.platform}</h5>
                                            <span className="text-theme-text/60 text-xs font-mono">@{user.handle}</span>
                                        </div>
                                    </div>

                                    {user.currentRating && (
                                        <div className="space-y-4">
                                            <div className="flex items-end justify-between">
                                                <div className="space-y-1">
                                                    <p className="text-theme-text/60 text-[10px] uppercase font-bold tracking-widest">Current Rating</p>
                                                    <span className="text-4xl font-black text-theme-text">{user.currentRating?.toFixed(0)}</span>
                                                </div>
                                                {user.maxRating && (
                                                    <div className="text-right text-theme-text/60 text-xs">
                                                        max: <span className="text-theme-text font-bold">{user.maxRating?.toFixed(0)}</span>
                                                    </div>
                                                )}
                                            </div>

                                            {user.rank && (
                                                <div className="pt-4 border-t border-theme-text/20">
                                                    <div className="flex items-center justify-between">
                                                        <span className="text-theme-text/60 text-xs uppercase font-bold">Global Rank</span>
                                                        <span className="text-theme-accent font-mono font-bold gradient-text">{user.rank}</span>
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    )}
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>

            <style dangerouslySetInnerHTML={{
                __html: `
                .custom-scrollbar::-webkit-scrollbar {
                    height: 4px;
                }
                .custom-scrollbar::-webkit-scrollbar-track {
                    background: transparent;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb {
                    background: var(--accent-color);
                    border-radius: 10px;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb:hover {
                    background: var(--accent-bright);
                }
                .gradient-text {
                    background: linear-gradient(to right, var(--text-color), var(--accent-color));
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                }
            `}} />
        </div>
    );
};

export default DSAStats;
