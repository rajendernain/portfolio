"use client";
import React, { Suspense, lazy } from "react";
import { IconQuestionMark } from "@tabler/icons-react";

const SiIcons = lazy(() => import("react-icons/si").then(mod => ({ default: (props) => {
    const { iconName, ...rest } = props;
    const Icon = mod[iconName];
    return Icon ? <Icon {...rest} /> : <IconQuestionMark {...rest} />;
}})));

const TbIcons = lazy(() => import("react-icons/tb").then(mod => ({ default: (props) => {
    const { iconName, ...rest } = props;
    const Icon = mod[iconName];
    return Icon ? <Icon {...rest} /> : <IconQuestionMark {...rest} />;
}})));

export function DynamicSkillIcon({ iconName, className }) {
    if (!iconName) return <IconQuestionMark className={className} />;

    const isSi = iconName.startsWith("Si");
    const isTb = iconName.startsWith("Tb");

    if (isSi) {
        return (
            <Suspense fallback={<div className={className} />}>
                <SiIcons iconName={iconName} className={className} />
            </Suspense>
        );
    }

    if (isTb) {
        return (
            <Suspense fallback={<div className={className} />}>
                <TbIcons iconName={iconName} className={className} />
            </Suspense>
        );
    }

    return <IconQuestionMark className={className} />;
}
