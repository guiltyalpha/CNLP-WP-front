import { useState, useRef, useEffect } from "react";
import classnames from "classnames";
import { Box } from "@mui/material";
import ReCAPTCHA from "react-google-recaptcha";
import { useContextSelector } from "use-context-selector";
import { FormikProps, useFormik } from "formik";
import Countdown from "react-countdown";
import * as yup from "yup";
import { DateTime } from "luxon";

import { Icon, Modal, Input, Button } from "@components";
import { AppContext, ApiContext } from "@context";

import st from "./subscription-popup.module.css";

interface FormFields {
  email: string
}

const SECONDS = 15;

export const SubscriptionPopup = () => {
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [countDate, setCountDate] = useState<string>("");

  const isSubscriptionPopupOpen = useContextSelector(AppContext, state => state.isSubscriptionPopupOpen);
  const setIsSubscriptionPopupOpen = useContextSelector(AppContext, state => state.setIsSubscriptionPopupOpen);
  const postSubscription = useContextSelector(ApiContext, state => state.postSubscription);

  const recaptchaRef = useRef<ReCAPTCHA>();

  const initialValues: FormFields = {
    email: "",
  };

  const validationSchema = yup.object({
    // eslint-disable-next-line no-useless-escape
    email: yup.string().required("Required").matches(/^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/, "The email address you've entered is invalid"),
  });

  const sendForm = async (values: FormFields) => {
    if(!postSubscription) {
      return;
    }

    setSubmitting(true);

    try {
      const token = await (recaptchaRef as any).current.executeAsync();
      (recaptchaRef as any).current.reset();

      await postSubscription({ email: values.email, reCaptchaToken: token });
    } catch (error) {
      console.log(error);
      // handle error
    } finally {
      setSubmitting(false);
    }
  };

  const formik: FormikProps<FormFields> = useFormik({
    initialValues,
    validateOnBlur: true,
    validationSchema: validationSchema,
    onSubmit: sendForm,
  });

  const handleClose = async () => {
    if(!setIsSubscriptionPopupOpen) {
      return;
    }

    await localStorage.setItem("subDis", "true");
    setIsSubscriptionPopupOpen(false);
  };

  useEffect(() => {
    const disableSub = localStorage.getItem("subDis");
    if(disableSub) {
      return;
    }

    // const subDelay = localStorage.getItem("subDelay");

    // if(subDelay) {
    //   const now = DateTime.now().toUnixInteger();

    //   if(+subDelay <= now && setIsSubscriptionPopupOpen) {
    //     setIsSubscriptionPopupOpen(true);

    //     return;
    //   }
    // }

    // const date = DateTime.now().plus({ seconds: SECONDS }).toUnixInteger();
    // setCountDate(`${ DateTime.fromSeconds(date) }`);
  }, []);

  return (
    <>
      { countDate !== "" && (
        <Countdown
          date={ countDate }
          renderer={ () => null }
          onComplete={ () => {
            if(setIsSubscriptionPopupOpen) {
              setIsSubscriptionPopupOpen(true);
            }
          } }
        />
        // <Countdown
        //   date={ countDate }
        //   renderer={ ({ formatted }: any) => {
        //     return <span className="c-font-color" style={ { position: "fixed", bottom: "20px", right: "20px", zIndex: 2 } }>{ formatted.days }d : { formatted.hours }h : { formatted.minutes }m : { formatted.seconds }s</span>;
        //   } }
        //   onComplete={ () => {
        //     if(setIsSubscriptionPopupOpen) {
        //       setIsSubscriptionPopupOpen(true);
        //     }
        //   } }
        // />
      ) }

      <Modal
        isOpen={ isSubscriptionPopupOpen }
        isCloseIcon={ false }
        handleClose={ () => {
          if(setIsSubscriptionPopupOpen) {
            setIsSubscriptionPopupOpen(false);
          }
        } }
      >
        <section className={ classnames(st.wrapper, "c-font-color") }>
          <header className={ st.header }>
            <Box
              className={ st.icon }
              ml="auto"
            >
              <Icon
                name="menu-close"
                size="24"
                onClick={ handleClose }
              />
            </Box>
          </header>

          <Box className={ st.content }>
            { process.env.NEXT_PUBLIC_APP_RECAPTCHA_INVISIBLE_PUBLIC && (
              <ReCAPTCHA
                // @ts-ignore
                ref={ recaptchaRef }
                size="invisible"
                sitekey={ process.env.NEXT_PUBLIC_APP_RECAPTCHA_INVISIBLE_PUBLIC }
              />
            ) }

            <Box
              className="c-font-32-38 c-fw-500 c-font-color"
              component="p"
              mb={ 4 }
            >Subscribe to our Blog</Box>

            <p className="c-font-16-22 c-font-color">Join the newsletter to receive the latest AlphaGuilty</p>
            <Box
              className="c-font-16-22 c-font-color"
              component="p"
              mb={ 5 }
            >Blog news & updates in your inbox.</Box>

            <form
              className={ st.form }
              autoComplete="off"
              onSubmit={ (e) => {
                e.preventDefault();
                formik.handleSubmit();
              } }
            >
              <Input
                className={ classnames(st.input, "c-full-width") }
                placeholder="Email address"
                name="email"
                value={ formik.values.email }
                error={ (formik.touched.email && Boolean(formik.errors.email)) }
                errortext={ formik.errors.email }
                onChange={ (e: any) => {
                  formik.setTouched({ ...formik.touched, email: true });
                  formik.handleChange(e);
                } }
              />

              <Button
                className={ st.button }
                loading={ submitting }
                style="primary"
                type="submit"
                disabled={ !formik.isValid || submitting }
              >
                Subscribe
              </Button>
            </form>
          </Box>
        </section>
      </Modal>
    </>
  );
};
