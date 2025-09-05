import * as Yup from "yup";

type Field = {
    fieldName: string;
    fieldCaptions: { language: string; caption: string }[];
    isVisible: boolean;
    isMandatory: boolean;
};

export const validationSchema = (
    t: (v: string) => string,
    showInfo: boolean,
    isFlexible: boolean,
    amountMin: number | Yup.Reference<number>,
    amountMax: number | Yup.Reference<number>,
    paymentFields: Field[],
    selectedOption: string
) => {
    const schema: Record<string, Yup.AnySchema> = {};

    schema.amount = isFlexible
        ? Yup.number()
            .nullable()
            .integer(t("wrongFormat"))
            .typeError(t("wrongFormat"))
            .min(amountMin, `${t("amountMin")} ${amountMin.toLocaleString("en-US")}`)
            .max(amountMax, `${t("amountMax")} ${amountMax.toLocaleString("en-US")}`)
            .required(t("required"))
        : Yup.number().typeError(t("wrongFormat")).notRequired();

    const hasField = (name: string) => paymentFields.some(f => f.fieldName === name);

    ["CustomerName", "AdditionalField"].forEach(field => {
        if (hasField(field)) {
            schema[field] = showInfo
                ? Yup.string()
                    .test("len", t("wrongFormat"), item => !item?.length || item.length < 256)
                    .required(t("required"))
                : Yup.string().notRequired();
        }
    });

    if (hasField("CustomerMobile")) {
        schema.CustomerMobile = showInfo
            ? Yup.string()
                .matches(
                    /^((\+[1-9]{1,4}[ \-]*)|(\([0-9]{2,3}\)[ \-]*)|([0-9]{2,4})[ \-]*)*?[0-9]{3,4}?[ \-]*[0-9]{3,4}?$/,
                    t("wrongFormat")
                )
                .required(t("required"))
            : Yup.string().notRequired();
    }

    if (hasField("CustomerEmail")) {
        schema.CustomerEmail = showInfo
            ? Yup.string().email(t("wrongFormat")).required(t("required"))
            : Yup.string().notRequired();
    }

    schema.paymentSystem = !selectedOption.length ? Yup.string().required(t("required")) : Yup.string().notRequired();

    return Yup.object().shape(schema);
};
