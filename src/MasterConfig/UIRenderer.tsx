import React, { useState } from "react";
import { View, StyleSheet } from "react-native";
import { get } from "lodash";
import { Label, TextVariant } from "../base/ds/components/Label/Label";
import InputBox from "../base/ds/components/InputBox/InputBox";
import { Button } from "../base/ds/components/Button/Button";
import { CustomImage } from "../base/ds/components/Image/Image";
import OTPGroup from "../base/ds/components/OTPFieldGroup/OTPFieldGroup";
import { ColorTokens } from "../base/color_tokens";
import { ChoiceButton, ChoiceButtonVariants, ChoiceButtonSize } from "../base/ds/components/ChoicePanel/ChoiceButton";

const componentMap: Record<string, any> = {
    Label,
    InputBox,
    Button,
    CustomImage,
    OTPGroup,
    ChoiceButton,
    Row: View,
};

const spacingMap: Record<string, number> = {
    "spacing.sm": 8,
    "spacing.md": 16,
    "spacing.lg": 24,
};

const componentDefaultsMapper: Record<string, any> = {
    Label: {
        text: "",
        color: "text.primary",
        textStyle: "BodyRegular",
        line: undefined,
        maxWidth: undefined,
        position: "left",
        shouldFormatCurrency: false,
    },
    InputBox: {
        size: "Normal",
        inputBoxType: "text",
        autoFocus: true,
        showHelperText: false,
        helperText: "",
        isDisabled: false,
        multiLine: false,
        numberOfLines: 1,
        showInputValue: true,
        isTransparent: false,
        keyboardType: "default",
    },
    Button: {
        type: "Primary",
        size: "Large",
        show: true,
        loading: false,
        disabled: false,
        iconHeight: 15,
        iconWidth: 15,
        skipAnalytics: false,
        title: "",
        titleColor: ColorTokens.button.outlined.stroke
        
    },
    CustomImage: {
        resizeMode: "contain",
        height: 100,
        width: 100,
        priority: "normal",
        spacing: 16,
        position: "left",
    },
    OTPGroup: {
        length: 4,
        type: "Large",
        error: false,
        isHidden: false,
        spacing: 16,
    },
    ChoiceButton: {
        isSelected: false,
        isDisabled: false,
        variant: ChoiceButtonVariants.v1,
        size: ChoiceButtonSize.SMALL,
    },
    Row: {
        style: {
            flexDirection: 'row',
            alignItems: 'center',
            gap: 8,
        }
    }
};

export const UIRenderer = ({ config, navigation }: any) => {
    const [form, setForm] = useState<Record<string, any>>({});

    const handleAction = (action: any) => {
        if (!action) return;
        
        if (action.type === "navigate" && action.route && navigation) {
            navigation.navigate(action.route, action.params || {});
        } else if (typeof action === "function") {
            action(form);
        }
    };

    const handleChange = (key: string, value: any) => {
        setForm((prev) => ({ ...prev, [key]: value }));
    };

    const resolveSpacing = (value: any) => {
        if (typeof value === "string") return spacingMap[value] || 0;
        return value || 0;
    };

    const resolveValue = (value: any) => {
        if (typeof value === "string" && value.includes(".")) {
            return get(ColorTokens, value, value);
        }
        return value;
    };

    const renderNode = (node: any, index: number): any => {
        const { type, props = {}, style = {}, key, subtitle, spacing } = node;

        const Component = componentMap[type];
        if (!Component) return null;


        // Merge defaults with configuration props
        const baseProps = componentDefaultsMapper[type] || {};
        const mergedProps = { ...baseProps, ...props };

        const resolvedProps = { ...mergedProps };
        Object.keys(resolvedProps).forEach((propKey) => {
            let val = resolvedProps[propKey];

            val = resolveValue(val);
            if (propKey === "textStyle" && typeof val === "string") {
                // Try direct enum value or key lookup
                const enumValue = TextVariant[val as keyof typeof TextVariant];
                if (enumValue) {
                    val = enumValue;
                } else {
                    // Fallback: Case-insensitive match against enum keys
                    const variantKey = Object.keys(TextVariant).find(
                        (k) => k.toLowerCase() === (val as string).toLowerCase()
                    );
                    if (variantKey) {
                        val = TextVariant[variantKey as keyof typeof TextVariant];
                    }
                }
            }
            resolvedProps[propKey] = val;
        });

        // Map 'uri' to 'Image' for CustomImage component compatibility
        if (type === "CustomImage" && resolvedProps.uri && !resolvedProps.Image) {
            resolvedProps.Image = resolvedProps.uri;
        }

        let content;
        if (type === "InputBox") {
            content = (
                <InputBox
                    {...resolvedProps}
                    value={form[key] || ""}
                    onChangeText={(val: string) => handleChange(key, val)}
                />
            );
        } else if (type === "Button") {
            content = (
                <Button
                    {...resolvedProps}
                    onClick={() => {
                        if (props.onPress) {
                            handleAction(props.onPress);
                        } else {
                            console.log("Form Data:", form);
                        }
                    }}
                />
            );
        } else if (type === "OTPGroup") {
            content = (
                <OTPGroup
                    {...resolvedProps}
                    value={form[key] || ""}
                    onChange={(val: string) => handleChange(key, val)}
                />
            );
        } else if (type === "Row") {
            content = (
                <View style={resolvedProps.style}>
                    {(node.children || []).map((child: any, childIndex: number) => 
                        renderNode({ ...child, spacing: 0 }, index + childIndex + 5000)
                    )}
                </View>
            );
        } else {
            content = <Component {...resolvedProps} />;
        }

        return (
            <View key={index} style={{ marginBottom: resolveSpacing(spacing || style.marginBottom || 16) }}>
                {content}
                {subtitle && (
                    <View style={{ marginTop: resolveSpacing(subtitle.spacing) }}>
                        {renderNode({ type: "Label", props: subtitle }, index + 1000)}
                    </View>
                )}
            </View>
        );
    };

    const renderSection = (section: any) => {
        return (
            <View>
                {section.map((node: any, index: number) =>
                    renderNode(node, index)
                )}
            </View>
        );
    };

    const { layout, sections } = config;
    return (
        <View
            style={{
                flex: 1,
                flexDirection: layout.type || "column",
                justifyContent: layout.justifyContent || "flex-start",
                alignItems: layout.alignItems || "stretch",
                padding: layout.padding || 0,
                backgroundColor: resolveValue(layout.bgColor),
                gap: layout.gap || 0,
            }}
        >
            <View style={{ alignItems: layout.alignItems || "stretch" }}>{renderSection(sections.top || [])}</View>
            <View style={{ alignItems: layout.alignItems || "stretch" }}>{renderSection(sections.bottom || [])}</View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
});