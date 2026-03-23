<!-- Add this inside HTML before closing body -->
<script>
function initMap() {
  var location = { lat: 11.9416, lng: 79.8083 }; // Example: Puducherry

  var map = new google.maps.Map(document.getElementById("map"), {
    zoom: 14,
    center: location,
  });

  var marker = new google.maps.Marker({
    position: location,
    map: map,
  });
}
</script>

<script async defer
src="https://maps.googleapis.com/maps/api/js?key=YOUR_API_KEY&callback=initMap">
</script>
function scrollToForm() {
  document.getElementById("appointment").scrollIntoView({
    behavior: "smooth"
  });
}

document.getElementById("appointmentForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let name = document.getElementById("name").value;
  let phone = document.getElementById("phone").value;

  if (name === "" || phone === "") {
    alert("Please fill all required fields");
    return;
  }

  document.getElementById("successMsg").innerText = 
    "Appointment booked successfully! We will contact you soon.";

  this.reset();
});