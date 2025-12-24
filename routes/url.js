const express = require("express");
const URL = require("../model/urlSchema");
const { nanoid } = require("nanoid");

const router = express.Router();

router.post("/", async (req, res) => {
  const body = req.body.url;
  if (!body) return res.status(400).send("Please provide URL");
  const id = nanoid(8);

  await URL.create({
    shortId: id,
    mainUrl: body,
    analytics: [],
  });

  return res.redirect(`/?shortId=${id}`);
});

router.get("/", async (req, res) => {
  const allUrls = await URL.find({});
  let url = null;
  if (req.query.shortId) {
    url = await URL.findOne({ shortId: req.query.shortId });
  }
  return res.render("home", {
    url: url,
    urls: allUrls,
  });
});

router.get("/:id", async (req, res) => {
  const id = req.params.id;
  if (!id) return res.status(400).json({ msg: "Please provide your id" });
  const url = await URL.findOneAndUpdate(
    {
      shortId: id,
    },
    {
      $push: {
        analytics: {
          clicks: Date.now(),
        },
      },
    }
  );
  if (url) {
    res.redirect(url.mainUrl);
  } else {
    return res.status(400).json({ msg: "Invalid ID" });
  }
});

router.get("/:id/analytics", async (req, res) => {
  const id = req.params.id;
  if (!id) return res.status(400).json({ msg: "Please provide your id" });
  const analytics = await URL.findOne({ shortId: id });
  if (analytics) {
    return res.status(200).send(analytics.analytics.length);
  }
});

module.exports = router;
