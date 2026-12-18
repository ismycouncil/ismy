(() => {
  const byId = (id) => document.getElementById(id);
  const form = byId("application"),
    review = byId("review"),
    category = byId("category");
  const prompts = {
    Student: "Programme of study and expected graduation year",
    Corporate:
      "Your role, organisation’s interest and Council nominator, if known",
    Associate: "Degree, relevant experience and proposer, if applicable",
  };
  const detail = byId("detail");
  function refresh() {
    byId("prompt").textContent =
      prompts[category.value] || "Qualification or relevant experience";
    detail.setCustomValidity(
      detail.value.trim() ? "" : "Please describe your eligibility.",
    );
  }
  category.onchange = detail.oninput = refresh;
  refresh();
  form.querySelector("[type=submit]").disabled = false;
  form.onreset = () => setTimeout(refresh, 0);
  form.onsubmit = (e) => {
    e.preventDefault();
    refresh();
    if (!form.reportValidity()) return;
    const subject = "ISMy membership application — " + category.value;
    const body = [
      "Dear Honorary Secretary,",
      "",
      "I wish to apply for ISMy membership.",
      "",
      ...["category", "full", "email", "phone", "org", "detail"].map((id) => {
        let field = byId(id);
        return (
          field.labels[0].textContent +
          ": " +
          (id === "category"
            ? category.selectedOptions[0].textContent
            : field.value.trim() || "—")
        );
      }),
      "",
      byId("agree").labels[0].textContent.trim(),
      "",
      "Regards,",
      byId("full").value.trim(),
    ].join("\r\n");
    byId("message").textContent = subject + "\n\n" + body;
    byId("request").href =
      "mailto:ismycouncil@gmail.com?subject=" +
      encodeURIComponent(subject) +
      "&body=" +
      encodeURIComponent(body);
    form.hidden = true;
    review.hidden = false;
    review.querySelector("h3").focus();
  };
  byId("edit").onclick = () => {
    review.hidden = true;
    form.hidden = false;
    byId("message").textContent = "";
    byId("feedback").textContent = "";
    byId("request").removeAttribute("href");
    category.focus();
  };
  byId("copy").onclick = async () => {
    try {
      await navigator.clipboard.writeText(byId("message").textContent);
      byId("feedback").textContent =
        "Copied. Paste the application into a new email.";
    } catch {
      window.getSelection().selectAllChildren(byId("message"));
      byId("feedback").textContent =
        "Application selected. Use your device’s Copy command.";
    }
  };
})();
