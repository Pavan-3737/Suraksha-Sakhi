import streamlit as st

st.set_page_config(
    page_title="Suraksha Sakhi",
    page_icon="🛡️",
    layout="wide"
)

st.title("🛡️ Suraksha Sakhi")
st.subheader("Your Digital Privacy Companion")

st.write(
    "Understand app permissions, privacy policies, "
    "and potential risks to your personal data."
)

st.divider()

st.header("🔍 Privacy Policy Analyzer")

app_name = st.text_input(
    "Enter the application name",
    placeholder="Example: Calculator App"
)

policy_text = st.text_area(
    "Paste the application's privacy policy here",
    height=250,
    placeholder="Paste privacy policy text here..."
)

if st.button("Analyze Privacy Policy"):
    if not app_name.strip():
        st.warning("Please enter the application name.")
    elif not policy_text.strip():
        st.warning("Please paste the privacy policy.")
    else:
        st.success("Information received! Privacy analysis will be added next.")

st.divider()

st.caption("Developed by Team Vision Coders | Prototype under development")