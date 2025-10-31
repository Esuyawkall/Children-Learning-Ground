$(document).ready(function() {

    // Entertainment section modal and button handlers
    $('.ent-upload').click(function() {
        $('#entertainmentUploadModal').css('display', 'block');
    });

    $('#entertainmentUploadModal .close, #entertainmentUploadModal .modal').click(function() {
        $('#entertainmentUploadModal').css('display', 'none');
    });

    // Upload button click handler
    $('.upload').click(function() {
        $('#uploadModal').css('display', 'block');
    });

    // Close modal when close button or outside modal is clicked
    $('.close, .modal').click(function() {
        $('#uploadModal').css('display', 'none');
    });

    // Prevent modal from closing when clicked inside the modal
    $('.modal-content').click(function(event) {
        event.stopPropagation();
    });

    // Show remove modal when remove button is clicked
    $(document).on('click', '.remove', function() {
        var contentId = $(this).data('contentid');
        $('#removeContentId').val(contentId); // Store content ID in a hidden input field
        $('#removeModal').show();
    });

    // Hide modal when close button or outside modal is clicked
    $('.close').click(function() {
        $('#removeModal').hide();
    });

    $(window).click(function(event) {
        if (event.target == $('#removeModal')[0]) {
            $('#removeModal').hide();
        }
    });

    
        
    
    

    // Form submission handler
    $('.submit-btn').click(function() {
        // Get form data
        var formData = new FormData($('#uploadForm')[0]);

        // Submit form data via AJAX
        $.ajax({
            url: 'submit_form.php',
            type: 'POST',
            data: formData,
            processData: false,
            contentType: false,
            success: function(response) {
                alert(response);
            },
            error: function(xhr, status, error) {
                alert('Error: ' + xhr.responseText);
            }
        });
    });

    // Notification icon click handler
    $('#notification-icon').click(function() {
        // Fetch messages from the database
        $.ajax({
            url: 'fetch_messages.php',
            method: 'GET',
            success: function(messages) {
                // Clear previous messages
                $('#messageTable tbody').empty();

                // Add fetched messages to the table
                messages.forEach(function(message) {
                    var status = message.clicked ? 'success' : 'danger';
                    var row = '<tr>' +
                                  '<td>' + message.message + '</td>' +
                                  '<td><span class="badge badge-' + status + '">' + status + '</span></td>' +
                                  '<td><button class="btn btn-primary reply" data-message-id="' + message.id + '">Reply</button></td>' +
                              '</tr>';
                    $('#messageTable tbody').append(row);
                });

                // Show the modal
                $('#messageModal').css('display', 'block');
            },
            error: function(xhr, status, error) {
                console.error('Error fetching messages:', error);
            }
        });
    });

    // Click event handler for replying to a message
    $(document).on('click', '.reply', function() {
        var messageId = $(this).data('messageid');
        var reply = prompt('Enter your reply:');
        if (reply !== null) {
            // Send reply to the database
            $.ajax({
                url: 'reply_message.php',
                method: 'POST',
                data: { messageId: messageId, reply: reply },
                success: function(response) {
                    alert(response);
                },
                error: function(xhr, status, error) {
                    console.error('Error replying to message:', error);
                }
            });
        }
    });
    
});



//remove grade-based content

// Wait for the document to be fully loaded
document.addEventListener("DOMContentLoaded", function() {
    // Attach click event to all buttons with class .remove-btn
    var removeButtons = document.querySelectorAll('.remove-btn');
    removeButtons.forEach(function(button) {
        button.addEventListener('click', function() {
            // Find the parent row (tr) of the clicked button
            var row = this.closest('tr');
            
            // Get the content ID from the data attribute
            var contentId = this.getAttribute('data-content-id');

            // Send AJAX request to delete the row
            var xhr = new XMLHttpRequest();
            xhr.open("POST", "remove_content.php", true);
            xhr.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");
            xhr.onreadystatechange = function() {
                if (xhr.readyState == 4 && xhr.status == 200) {
                    // Check if deletion was successful
                    var response = JSON.parse(xhr.responseText);
                    if (response.status === "success") {
                        // Remove the row from the table if deletion was successful
                        row.remove();
                        alert(response.message);
                    } else {
                        alert(response.message);
                    }
                }
            };
            xhr.send("contentId=" + contentId);
        });
    });
});



    //ENTERTAINMENT UPLOAD

document.addEventListener("DOMContentLoaded", function() {
        // Find the upload button
        var uploadBtn = document.querySelector(".ent-submit-btn");
    
        // Add click event listener to the button
        uploadBtn.addEventListener("click", function() {
            // Find the form
            var form = document.getElementById("entertainmentUploadForm");
    
            // Create FormData object to store form data
            var formData = new FormData(form);
    
            // Send AJAX request to PHP script
            var xhr = new XMLHttpRequest();
            xhr.open("POST", "submit_slide.php", true); // Adjust the PHP script URL accordingly
            xhr.onload = function() {
                if (xhr.status === 200) {
                    // Handle successful response (if needed)
                    console.log(xhr.responseText);
                } else {
                    // Handle error
                    console.error('Form submission failed. Error code: ' + xhr.status);
                }
            };
            xhr.onerror = function() {
                // Handle network errors
                console.error('Network error occurred while submitting the form.');
            };
            xhr.send(formData);
        });
    });
    
    
    //ENTERTAINMENT REMOVE

    $(document).ready(function() {
        // Show modal to choose table when remove button is clicked
        $(document).on('click', '.ent-remove', function() {
            $('#tableSelectionModal').show();
        });
    
        // Close table selection modal when close button is clicked
        $(document).on('click', '#closeTableSelectionModal', function() {
            $('#tableSelectionModal').hide();
        });
    
        // Close table selection modal when clicked outside the modal
        $(document).on('click', function(event) {
            if (event.target == $('#tableSelectionModal')[0]) {
                $('#tableSelectionModal').hide();
            }
        });
    
        // Open corresponding modal based on user's choice
        $(document).on('click', '.table-option', function() {
            var tableName = $(this).data('table');
            var modalId = '#' + tableName;
            $('#tableSelectionModal').hide(); // Hide the table selection modal
            fetchDataAndDisplayModal(tableName);


        // Function to fetch and display data in the modal
        function fetchDataAndDisplayModal(tableName) {
            var modalId = '#' + tableName;
            console.log('Fetching data for table: ' + tableName);
            $.ajax({
                url: 'fetch_slide.php',
                type: 'POST',
                dataType: 'json',
                data: {tableName: tableName},
                success: function(response) {
                    console.log('Received response:', response);
                    if (response.length > 0) {
                        // Generate HTML for table rows
                        var html = '<table class="table">';
                        html += '<thead><tr><th>Title</th><th>Thumbnail</th><th>Link</th><th>Category</th><th>Description</th><th>Action</th></tr></thead><tbody>';
                        $.each(response, function(index, item) {
                            html += '<tr>';
                            html += '<td>' + item.title + '</td>';
                            html += '<td>' + item.thumbnail + '</td>';
                            html += '<td>' + item.link + '</td>';
                            html += '<td>' + item.category + '</td>';
                            html += '<td>' + item.description + '</td>';
                            html += '<td><button class="btn btn-danger remove-btn" data-content-id="' + item.contentid + '">Remove</button></td>';
                            html += '</tr>';
                        });
                        html += '</tbody></table>';
                        // Set HTML content to modal data container
                        $(modalId + 'DataContainer').html(html);
                        // Show the modal
                        $(modalId).show();
                    } else {
                        // No data found
                        $(modalId + 'DataContainer').html('<p>No data found</p>');
                        $(modalId).show();
                    }
                },
                error: function(xhr, status, error) {
                    console.error('Error fetching data:', error);
                }
            });
        }
    });
        // Event listener for table option click
      $(document).on('click', '.table-option', function() {
            var tableName = $(this).data('table').substring(1); // Remove '#' from the table ID
            fetchDataAndDisplayModal(tableName);
        });
    });



    
   // JavaScript to display selection modal and corresponding modals
document.addEventListener('DOMContentLoaded', function () {
    var tableSelectionModal = document.getElementById('tableSelectionModal');
    var tableOptions = document.querySelectorAll('.table-option');

    // Function to display selection modal
    function displayTableSelectionModal() {
        tableSelectionModal.style.display = 'block';
    }

    // Function to display corresponding modal based on selection
    function displayCorrespondingModal(tableId) {
        var modal = document.getElementById(tableId);
        if (modal) {
            modal.style.display = 'block';
            fetchTableData(tableId);
        }
    }

    // Event listeners for table options
    tableOptions.forEach(function (option) {
        option.addEventListener('click', function (event) {
            var tableId = event.target.dataset.table;
            displayCorrespondingModal(tableId);
        });
    });

    // Close modal event listeners
    var closeButtons = document.querySelectorAll('.modal .close');
    closeButtons.forEach(function (button) {
        button.addEventListener('click', function (event) {
            var modal = event.target.closest('.modal');
            modal.style.display = 'none';
        });
    });

     // Function to fetch data for corresponding modal
    function fetchTableData(tableId) {
        // AJAX request to PHP script to fetch data
        var xhr = new XMLHttpRequest();
        xhr.onreadystatechange = function () {
            if (xhr.readyState == 4 && xhr.status == 200) {
                var responseData = xhr.responseText;
                var dataContainer = document.getElementById(tableId + 'DataContainer');
                if (dataContainer) {
                    dataContainer.innerHTML = responseData;
                }
            }
        };
        xhr.open("GET", "fetch_slide.php?table=" + tableId, true);
        xhr.send();
    }

    // Event listener for close button in table selection modal
    var closeTableSelectionModal = document.getElementById('closeTableSelectionModal');
    if (closeTableSelectionModal) {
        closeTableSelectionModal.addEventListener('click', function () {
            tableSelectionModal.style.display = 'none';
        });
    }

    // Event listener for escape key to close modals
    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') {
            document.querySelectorAll('.modal').forEach(function (modal) {
                modal.style.display = 'none';
            });
        }
    });

    // JavaScript to handle the click event of the remove button
document.addEventListener('DOMContentLoaded', function () {
    // Event listener for remove buttons
    document.addEventListener('click', function (event) {
        if (event.target.classList.contains('.ent-remove-btn')) {
            var dataId = event.target.dataset.id;
            var tableId = event.target.closest('.modal').id; // Get the ID of the modal containing the table
            removeDataFromTable(tableId, dataId);
        }
    });
});


// Function to remove data from the database
function removeDataFromTable(tableId, dataId) {
    // Send request to PHP script to delete data
    fetch(`remove_slide.php?table=${tableId}&id=${dataId}`)
        .then(response => response.text())
        .then(data => {
            if (data.trim() === "Data deleted successfully") {
                // If deletion successful, reload the modal content to reflect changes
                fetchTableData(tableId);
                console.log('Data deleted successfully');
            } else {
                console.error('Failed to delete data:', data);
            }
        })
        .catch(error => console.error('Error deleting data:', error));
}

});
