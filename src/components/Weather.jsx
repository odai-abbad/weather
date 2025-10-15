import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import CloudIcon from "@mui/icons-material/Cloud";
import Button from "@mui/material/Button";
import axios from "axios";
import { useEffect, useState } from "react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import "moment/dist/locale/ar";

const Weather = () => {
  let cancelAxios = null;

  const [lang, setLang] = useState("ar");
  const [dateAndTime, setDateAndTime] = useState("");
  const { t, i18n } = useTranslation();

  const [temp, setTemp] = useState({
    number: null,
    description: "",
    min: null,
    max: null,
    icon: null,
  });

  function handleLanguageClick() {
    if (lang == "ar") {
      setLang("en");
      i18n.changeLanguage("en");
      moment.locale("en");
    } else {
      setLang("ar");
      i18n.changeLanguage("ar");
      moment.locale("ar");
    }
    setDateAndTime(moment().format("LL"));
  }

  useEffect(() => {
    setDateAndTime(moment().format("LL"));
    i18n.changeLanguage("ar");

    axios
      .get(
        "YOUR API",
        {
          cancelToken: new axios.CancelToken((c) => {
            cancelAxios = c;
          }),
        }
      )
      .then(function (response) {
        // handle success
        const resTemp = Math.round(response.data.main.temp - 273.15);
        const min = Math.round(response.data.main.temp_min - 273.15);
        const max = Math.round(response.data.main.temp_max - 273.15);
        const description = response.data.weather[0].description;
        const icon = response.data.weather[0].icon;
        setTemp({
          number: resTemp,
          description: description,
          min: min,
          max: max,
          icon: icon,
        });
      })
      .catch(function (error) {
        // handle error
        console.log(error);
      });
    return () => {
      cancelAxios();
    };
  }, []);

  return (
    <Container maxWidth="sm">
      {/* CONTENT CONTAINER */}
      <div
        style={{
          height: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {/* CARD */}
        <div
          style={{
            width: "100%",
            background: "rgb(28 25 91 / 36%)",
            color: "white",
            padding: "10px",
            borderRadius: "15px",
            boxShadow: "0px 11px 1px rgba(0 ,0 ,0 ,0.05)",
          }}
        >
          {/* CONTENT */}
          <div>
            {/* CITY & TIME */}
            <div
              style={{
                display: "flex",
                direction: lang == "ar" ? "rtl" : "ltr",
                alignItems: "end",
                justifyContent: "start",
              }}
            >
              <Typography
                variant="h2"
                style={{ marginRight: "20px", fontWeight: "bold" }}
              >
                {t("Amman")}
              </Typography>
              <Typography variant="h5" style={{ marginRight: "20px" }}>
                {dateAndTime}
              </Typography>
            </div>
            {/*== CITY & TIME ==*/}

            <hr />

            {/* CONTAINER OF DEGREE & CLOUD ICON */}
            <div
              style={{
                display: "flex",
                direction: lang == "ar" ? "rtl" : "ltr",
                justifyContent: "space-around",
              }}
            >
              {/* DEGREE & DESCRIPTION */}
              <div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {/* TEMP */}
                  <div>
                    <Typography
                      variant="h1"
                      style={{ marginRight: "20px", textAlign: "right" }}
                    >
                      {temp.number}
                    </Typography>
                  </div>
                  {/*== TEMP ==*/}

                  <img
                    src={`https://openweathermap.org/img/wn/${temp.icon}@2x.png`}
                  />
                </div>

                <Typography
                  variant="h6"
                  style={{
                    marginRight: "20px",
                    textAlign: lang == "ar" ? "right" : "left",
                  }}
                >
                  {t(temp.description)}
                </Typography>

                {/* MIN & MAX */}
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    direction: lang == "ar" ? "rtl" : "ltr",
                    marginRight: "20px",
                    height: "20%",
                  }}
                >
                  <Typography variant="h7">
                    {t("min")}:{temp.min}{" "}
                  </Typography>
                  <Typography variant="h7" style={{ margin: "0px 5px" }}>
                    |
                  </Typography>
                  <Typography variant="h7">
                    {t("max")}:{temp.max}
                  </Typography>
                </div>
                {/*== MIN & MAX ==*/}
              </div>
              {/*== DEGREE & DESCRIPTION ==*/}

              <CloudIcon
                sx={{
                  fontSize: {
                    xs: 100,
                    sm: 180,
                    md: 200,
                    lg: 200,
                  },
                }}
              />
            </div>
            {/*== CONTAINER OF DEGREE & CLOUD ICON ==*/}
          </div>
          {/*== CONTENT ==*/}
        </div>
        {/*== CARD ==*/}

        {/* LANGUAGE BUTTON */}
        <div
          style={{
            display: "flex",
            justifyContent: "end",
            width: "100%",
            direction: lang == "ar" ? "rtl" : "ltr",
          }}
        >
          <Button
            variant="text"
            style={{ color: "white", marginTop: "10px" }}
            onClick={handleLanguageClick}
          >
            {lang == "ar" ? "انجليزي" : "arabic"}
          </Button>
        </div>
        {/*== LANGUAGE BUTTON ==*/}
      </div>
      {/*== CONTENT CONTAINER ==*/}
    </Container>
  );
};

export default Weather;
