import React, { useState, useEffect, useRef } from "react";
import { VStack, Input, TextArea, Checkbox, Radio, Box, Text } from "native-base";
import styles from "./style";
import colors from "../../CommonStyleSheet/Color";
import Uncheck from '../../Assets/Images/uncheck.svg';
import Check from '../../Assets/Images/Check.svg'

const MemoizedTextArea = React.memo(({ questionId, formValues, setFormValues, index }) => {
    const [localText, setLocalText] = useState(formValues[questionId]?.[index] || "");
    const lastUpdateRef = useRef(null);

    useEffect(() => {
        if (lastUpdateRef.current) clearTimeout(lastUpdateRef.current);

        lastUpdateRef.current = setTimeout(() => {
            setFormValues((prev) => {
                if (prev[questionId]?.[index] !== localText) {
                    return {
                        ...prev,
                        [questionId]: {
                            ...(prev[questionId] || {}),
                            [index]: localText,
                        },
                    };
                }
                return prev;
            });
        }, 500);

        return () => clearTimeout(lastUpdateRef.current);
    }, [localText]);

    return (
        <TextArea
            mt={2}
            placeholder="Write your answer"
            value={localText}
            onChangeText={setLocalText} // Only updates local state
            borderColor="gray.300"
            focusOutlineColor={colors.Primary}
            borderRadius={10}
            placeholderTextColor={colors.LightPrimary}
            backgroundColor={"white"}
            h={20}
        />
    );
});


const DynamicForm = ({ formData, formValues, setFormValues }) => {



    const handleInputChange = (questionId, value, index) => {
        setFormValues((prev) => ({
            ...prev,
            [questionId]: { ...prev[questionId], [index]: value },
        }));
    };

    const handleTextAreaChange = (questionId, value, index) => {
        setFormValues((prev) => {
            return {
                ...prev,
                [questionId]: {
                    ...(prev[questionId] || {}), // Ensure existing values are preserved
                    [index]: value,
                },
            };
        });
    };


    const handleRadioChange = (questionId, value, index) => {
        setFormValues((prev) => ({
            ...prev,
            [questionId]: { ...prev[questionId], [index]: value },
        }));
    };

    const handleCheckboxChange = (questionId, option, index) => {
        setFormValues((prev) => {
            const existingValues = prev[questionId] ? { ...prev[questionId] } : {};
            const currentOptions = existingValues[index] || [];

            existingValues[index] = currentOptions.includes(option)
                ? currentOptions.filter((val) => val !== option)
                : [...currentOptions, option];

            return { ...prev, [questionId]: existingValues };
        });
    };

    return (
        <VStack space={4} w="95%" mt={4} mx="auto">
            {formData.map((item, itemIndex) => (
                <Box key={itemIndex}>
                    <Text style={styles.qution1}>{item?.number ? 'Question' : 'Task'} {item?.number || item?.taskNumber}</Text>
                    <Text style={styles.qExplaneText}>{item?.question}</Text>

                    {(item.inputType === "text") && (
                        <Input
                            mt={2}
                            placeholder="Enter your answer"
                            value={formValues[item.number || item?.taskNumber]?.[itemIndex] || ""}
                            onChangeText={(value) => handleInputChange(item.number || item?.taskNumber, value, itemIndex)}
                            borderColor="gray.300"
                            borderRadius={10}
                        />
                    )}

                    {(item.inputType === "multiple-choice") && (
                        <Box>
                            {item.inputElements.map((_, idx) => (
                                <Box key={idx}>
                                    <Input
                                        mt={2}
                                        placeholder={`List Element`}
                                        value={formValues[item.number || item?.taskNumber]?.[idx] || ""}
                                        onChangeText={(value) => handleInputChange(item.number || item?.taskNumber, value, idx)}
                                        borderColor="gray.300"
                                        focusOutlineColor={colors.Primary}
                                        borderRadius={10}
                                        color={colors.Primary}
                                        placeholderTextColor={colors.LightPrimary}
                                        backgroundColor={"white"}
                                        h={12}
                                    />
                                    {/* <Text fontSize="sm" color="gray.500" mt={1}>
                                        {typeof formValues[item.number||item?.taskNumber]?.[idx] === "string"
                                            ? formValues[item.number||item?.taskNumber]?.[idx].trim().split(/\s+/).filter(Boolean).length
                                            : 0}/60 words
                                    </Text> */}
                                </Box>
                            ))}
                        </Box>
                    )}

                    {(item?.inputType === "open-ended" || item?.type === "open-ended") && (
                        <Box>
                            <MemoizedTextArea
                                questionId={item.number || item?.taskNumber}
                                formValues={formValues}
                                setFormValues={setFormValues}
                                index={itemIndex}
                            />
                            <Text fontSize="sm" color="gray.500" mt={1}>
                                {typeof formValues[item.number || item?.taskNumber]?.[itemIndex] === "string"
                                    ? formValues[item.number || item?.taskNumber]?.[itemIndex].trim().split(/\s+/).filter(Boolean).length
                                    : 0}/60 words
                            </Text>
                        </Box>
                    )}

                    {(item.inputType === "single-choice" || item?.type === "single-choice") && (
                        <Radio.Group
                            name={`radio-group-${item.number || item?.taskNumber}`}
                            value={formValues[item.number || item?.taskNumber]?.[itemIndex] || ""}
                            onChange={(value) => handleRadioChange(item.number || item?.taskNumber, value, itemIndex)}
                        >
                            {item.options?.map((option) => (
                                <Radio
                                    key={option.id}
                                    value={option.answer}
                                    my={2}
                                    _text={{ color: formValues[item.number || item?.taskNumber]?.[itemIndex] === option.answer ? "orange.500" : "gray.500", fontWeight: "400", fontFamily: 'Manrope-SemiBold' }}
                                    _checked={{ borderColor: "orange.500", _icon: { color: "orange.500" } }}
                                    size="sm"
                                >
                                    {option.answer}
                                </Radio>
                            ))}
                        </Radio.Group>
                    )}

                    {(item.type === "multiple-choice") && (
                        item.options?.map((option, idx) => (
                            <Checkbox
                                key={option.id}
                                size="sm"
                                p={1}
                                borderColor={
                                    formValues[item.number || item?.taskNumber]?.[itemIndex]?.includes(option.answer)
                                        ? "orange.500"
                                        : "gray.400"
                                }
                                _checked={{
                                    borderColor: "orange.500",
                                    padding: 1,
                                    bg: "white", // keep white background when checked
                                }}
                                icon={
                                    formValues[item.number || item?.taskNumber]?.[itemIndex]?.includes(option.answer) ? (
                                        <Box
                                            width={1}
                                            height={1}
                                            bg="orange.500"
                                            borderRadius={2}
                                        />
                                    ) : (
                                        <Box />
                                    )
                                }
                                isChecked={formValues[item.number || item?.taskNumber]?.[itemIndex]?.includes(option.answer)}
                                onChange={() => handleCheckboxChange(item.number || item?.taskNumber, option.answer, itemIndex)}
                                mt={2}
                                _text={{
                                    color: formValues[item.number || item?.taskNumber]?.[itemIndex]?.includes(option.answer)
                                        ? "orange.500"
                                        : "gray.500",
                                    fontWeight: "600",
                                    fontFamily: 'Manrope-SemiBold'
                                }}
                            >
                                {option.answer}
                            </Checkbox>

                        ))
                    )}
                </Box>
            ))}
        </VStack>
    );
};

export default DynamicForm;