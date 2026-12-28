from html import escape


def password_recovery_template(
    full_name: str,
    reset_link: str
) -> str:

    name = escape(full_name)
    link = escape(reset_link, quote=True)

    return f"""
    <!DOCTYPE html>
    <html>
    <body style="
        margin:0;
        padding:0;
        background-color:#edf3f9;
        font-family:Arial,sans-serif;
    ">

        <div style="
            max-width:600px;
            margin:30px auto;
            background-color:#ffffff;
            border-radius:14px;
            overflow:hidden;
            border:1px solid #cbd9e8;
        ">

            <div style="
                background-color:#245a91;
                padding:28px;
                color:#ffffff;
                text-align:center;
            ">

                <h1 style="margin:0;font-size:28px;">
                    RPPL DMS
                </h1>

                <p style="margin:8px 0 0;">
                    Drawing Management System
                </p>

            </div>

            <div style="
                padding:30px;
                color:#203c59;
            ">

                <h2>Password Recovery</h2>

                <p>Hello {name},</p>

                <p>
                    We received a request to reset your
                    RPPL DMS account password.
                </p>

                <p>
                    Use the button below to continue
                    with password recovery.
                </p>

                <div style="
                    text-align:center;
                    margin:30px 0;
                ">

                    <a href="{link}" style="
                        background-color:#245a91;
                        color:#ffffff;
                        padding:14px 28px;
                        border-radius:8px;
                        text-decoration:none;
                        display:inline-block;
                        font-weight:bold;
                    ">
                        Reset Password
                    </a>

                </div>

                <p>
                    If you did not request a password
                    reset, please ignore this email.
                </p>

                <hr style="
                    border:0;
                    border-top:1px solid #cbd9e8;
                ">

                <p style="
                    color:#60788f;
                    font-size:13px;
                ">
                    RPPL Drawing Management System<br>
                    Automated notification email.
                </p>

            </div>

        </div>

    </body>
    </html>
    """