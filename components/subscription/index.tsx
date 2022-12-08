import { useState, useRef } from "react";
import classnames from "classnames";
import ReCAPTCHA from "react-google-recaptcha";
import { useContextSelector } from "use-context-selector";
import { useRouter } from "next/router";

import { AnalyticsContext, ApiContext, AppContext } from "@context";
import { pageName } from "@services";
import { Icon } from "@components";

import st from "./subscription.module.css";

export const Subscription = () => {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [isLoaded, setIsLoaded] = useState(true);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isError, setIsError] = useState(false);

  const prevLocation = useContextSelector(AppContext, state => state.prevLocation);
  const userData = useContextSelector(AnalyticsContext, state => state.userData);
  const sendAnalyticsData = useContextSelector(AnalyticsContext, state => state.sendAnalyticsData);
  const postSubscription = useContextSelector(ApiContext, state => state.postSubscription);

  const recaptchaRef = useRef<ReCAPTCHA>();

  const handleClick = () => {
    if(isSuccess) {
      setEmail("");
      setIsSuccess(false);

      return;
    }

    submit();
  };

  const submit = async () => {
    if(!postSubscription) {
      return;
    }

    try {
      setIsLoaded(false);
      const token = await (recaptchaRef as any).current.executeAsync();
      (recaptchaRef as any).current.reset();

      await postSubscription({ email: email, reCaptchaToken: token });

      if(sendAnalyticsData) {
        const prevLocationValue = prevLocation ? prevLocation.current : null;

        sendAnalyticsData({
          ...userData,
          type: "Email Subscription",
          currentPageName: pageName(router),
          email: email, previousPage: pageName(prevLocationValue),
        });
      }

      setIsSuccess(true);
    } catch (error) {
      setIsError(true);
    } finally {
      setIsLoaded(true);
    }
  };

  const change = (event: any) => {
    setIsSuccess(false);
    setIsError(false);
    setEmail(event.target.value);
  };

  return (
    <div className={ st.wrapper }>
      <div className={ st["input-wrapper"] }>
        { process.env.NEXT_PUBLIC_APP_RECAPTCHA_INVISIBLE_PUBLIC && (
          <ReCAPTCHA
            // @ts-ignore
            ref={ recaptchaRef }
            size="invisible"
            sitekey={ process.env.NEXT_PUBLIC_APP_RECAPTCHA_INVISIBLE_PUBLIC }
          />
        )}

        <input
          className={ classnames({ "c-input-error": isError }, "c-input") }
          value={ email }
          placeholder="Email address"
          type="text"
          onChange={ change }
          onKeyPress={ (e) => {
            e.key === "Enter" && submit();
          } }
        />

        <button
          className={ classnames({ [st.loading]: !isLoaded, [st.success]: isSuccess }, st.button) }
          onClick={ handleClick }
          disabled={ !isLoaded }
        >
          { isLoaded && !isSuccess && (
            <Icon
              name="link-arrow-left"
              size="20"
            />
          ) }

          { isLoaded && isSuccess && (
            <Icon
              name="check-mark"
              size="20"
            />
          ) }

          { !isLoaded && (
            <Icon
              className={ classnames("rotating") }
              name="loading"
              size="20"
            />
          ) }
        </button>
      </div>

      { isError && (
        <p className={ classnames(st.message, "c-text-error c-font-14-20") }>
          The email address you&#39;ve entered is invalid.
        </p>
      ) }
    </div>
  );
};
