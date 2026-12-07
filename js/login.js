// Function to attempt login
function tryLogin() {
    // Get the username and password values from the input fields
    let un = $("#txtUsername").val();
    let pw = $("#txtPassword").val();
    
    // Check if username and password are not empty
    if (un.trim() !== "" && pw.trim() !== "") {
        // Make an AJAX call to verify login
        $.ajax({
            url: "ajaxhandler/loginAjax.php", // URL for the server-side script
            type: "POST",                     // Send data as a POST request
            dataType: "json",                 // Expect a JSON response
            data: { user_name: un, password: pw, action: "verifyUser" }, // Data to send

            // Before sending the request, prepare UI changes
            beforeSend: function() {
                $("#diverror").removeClass("applyerrordiv"); // Hide any previous error messages
                $("#lockscreen").addClass("applylockscreen"); // Show loading screen (if present)
            },

            // Handle a successful response
            success: function(rv) {
                $("#lockscreen").removeClass("applylockscreen"); // Hide loading screen
                if (rv['status'] == "ALL OK") {
                    // If login is successful, redirect to attendance page
                    document.location.replace("attendance.php");
                } else {
                    // If login fails, display the error message
                    $("#diverror").addClass("applyerrordiv");
                    $("#errormessage").text(rv['status']);
                }
            },

            // Handle an error response (e.g., network issue or server error)
            error: function() {
                alert("Oops, something went wrong");
            }
        });
    }
}

// Run this code only when the document is fully loaded
$(function() {
    // Event listener for the login button click
    $(document).on("click", "#btnLogin", function() {
        tryLogin(); // Call tryLogin function when button is clicked
    });
});
