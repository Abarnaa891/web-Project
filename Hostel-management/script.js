let hostelData = {
            students: [],
            rooms: [],
            complaints: []
        };

        function loadData() {
            const savedData = localStorage.getItem('hostelData');
            if (savedData) {
                hostelData = JSON.parse(savedData);
            } else {
    
                initializeSampleData();
            }
            updateDashboard();
            renderAll();
        }
    
        function initializeSampleData() {
            hostelData = {
                students: [
                    {
                        id: "S001",
                        name: "John Smith",
                        email: "john.smith@example.com",
                        phone: "123-456-7890",
                        room: "A101",
                        course: "Computer Science",
                        dateAdded: new Date().toISOString()
                    },
                    {
                        id: "S002",
                        name: "Emma Johnson",
                        email: "emma.j@example.com",
                        phone: "123-456-7891",
                        room: "A102",
                        course: "Electrical Engineering",
                        dateAdded: new Date().toISOString()
                    },
                    {
                        id: "S003",
                        name: "Michael Brown",
                        email: "michael.b@example.com",
                        phone: "123-456-7892",
                        room: "B201",
                        course: "Mechanical Engineering",
                        dateAdded: new Date().toISOString()
                    }
                ],
                rooms: [
                    {
                        number: "A101",
                        type: "Single",
                        capacity: 1,
                        floor: "Ground",
                        status: "Occupied",
                        occupants: ["S001"]
                    },
                    {
                        number: "A102",
                        type: "Double",
                        capacity: 2,
                        floor: "Ground",
                        status: "Occupied",
                        occupants: ["S002"]
                    },
                    {
                        number: "B201",
                        type: "Triple",
                        capacity: 3,
                        floor: "1st",
                        status: "Occupied",
                        occupants: ["S003"]
                    },
                    {
                        number: "B202",
                        type: "Double",
                        capacity: 2,
                        floor: "1st",
                        status: "Available",
                        occupants: []
                    },
                    {
                        number: "C301",
                        type: "Quad",
                        capacity: 4,
                        floor: "2nd",
                        status: "Available",
                        occupants: []
                    },
                    {
                        number: "C302",
                        type: "Single",
                        capacity: 1,
                        floor: "2nd",
                        status: "Maintenance",
                        occupants: []
                    }
                ],
                complaints: [
                    {
                        id: "C001",
                        studentId: "S001",
                        studentName: "John Smith",
                        room: "A101",
                        type: "Electrical",
                        priority: "Medium",
                        description: "Power socket not working in the room",
                        status: "Pending",
                        date: new Date().toISOString()
                    },
                    {
                        id: "C002",
                        studentId: "S002",
                        studentName: "Emma Johnson",
                        room: "A102",
                        type: "Plumbing",
                        priority: "High",
                        description: "Water leakage from the bathroom tap",
                        status: "Resolved",
                        date: new Date(Date.now() - 86400000).toISOString() // Yesterday
                    }
                ]
            };
            saveData();
        }

        
        function saveData() {
            localStorage.setItem('hostelData', JSON.stringify(hostelData));
        }

    
        function updateDashboard() {
        
            document.getElementById('total-students').textContent = hostelData.students.length;
            
    
            const availableRooms = hostelData.rooms.filter(room => room.status === "Available").length;
            document.getElementById('available-rooms').textContent = availableRooms;
            

            const pendingComplaints = hostelData.complaints.filter(complaint => complaint.status === "Pending").length;
            document.getElementById('pending-complaints').textContent = pendingComplaints;
            
        
            const totalCapacity = hostelData.rooms.reduce((sum, room) => sum + room.capacity, 0);
            const occupiedSpots = hostelData.students.length;
            const occupancyRate = totalCapacity > 0 ? Math.round((occupiedSpots / totalCapacity) * 100) : 0;
            document.getElementById('occupancy-rate').textContent = `${occupancyRate}%`;
            
        
            updateRecentActivity();
        }

    
        function updateRecentActivity() {
            const recentActivity = document.getElementById('recent-activity');
            
        
            const activities = [];
            
        
            const recentStudents = [...hostelData.students]
                .sort((a, b) => new Date(b.dateAdded) - new Date(a.dateAdded))
                .slice(0, 2);
            
            recentStudents.forEach(student => {
                activities.push({
                    type: 'student',
                    title: `New Student Added`,
                    description: `${student.name} assigned to Room ${student.room}`,
                    date: new Date(student.dateAdded).toLocaleDateString(),
                    icon: 'auser-plus'
                });
            });
            
        
            const recentComplaints = [...hostelData.complaints]
                .sort((a, b) => new Date(b.date) - new Date(a.date))
                .slice(0, 2);
            
            recentComplaints.forEach(complaint => {
                activities.push({
                    type: 'complaint',
                    title: `New ${complaint.type} Complaint`,
                    description: `${complaint.studentName} in Room ${complaint.room}`,
                    date: new Date(complaint.date).toLocaleDateString(),
                    icon: 'aexclamation-circle'
                });
            });
            
        
            activities.sort((a, b) => new Date(b.date) - new Date(a.date));
            const recentActivities = activities.slice(0, 4);
            
        
            recentActivity.innerHTML = recentActivities.map(activity => `
                <div class="card">
                    <div class="card-title">
                        <span>${activity.title}</span>
                        <i class="${activity.icon}"></i>
                    </div>
                    <div class="card-detail">
                        <i class="ainfo-circle"></i>
                        <span>${activity.description}</span>
                    </div>
                    <div class="card-detail">
                        <i class="acalendar-alt"></i>
                        <span>${activity.date}</span>
                    </div>
                </div>
            `).join('');
        }

    
        function showNotification(message, isError = false) {
            const notification = document.getElementById('notification');
            const notificationMessage = document.getElementById('notification-message');
            
            notificationMessage.textContent = message;
            
            if (isError) {
                notification.style.backgroundColor = "#e74c3c";
                notification.querySelector('i').className = "aexclamation-circle";
            } else {
                notification.style.backgroundColor = "#2ecc71";
                notification.querySelector('i').className = "acheck-circle";
            }
            
            notification.classList.add('show');
            
            setTimeout(() => {
                notification.classList.remove('show');
            }, 3000);
        }


        function generateId(prefix) {
            return prefix + Math.random().toString(36).substr(2, 9).toUpperCase();
        }

        
        function renderAll() {
            renderStudents();
            renderRooms();
            renderComplaints();
            renderAvailability();
            populateRoomOptions();
            populateStudentOptions();
        }

    
        function renderStudents(filter = '') {
            const studentList = document.getElementById('student-list');
            const filteredStudents = hostelData.students.filter(student => 
                student.name.toLowerCase().includes(filter.toLowerCase()) ||
                student.id.toLowerCase().includes(filter.toLowerCase()) ||
                student.room.toLowerCase().includes(filter.toLowerCase())
            );
            
            studentList.innerHTML = filteredStudents.map(student => {
                const room = hostelData.rooms.find(r => r.number === student.room);
                const roomStatus = room ? room.status : 'Unknown';
                const statusClass = roomStatus === 'Available' ? 'status-available' : 
                                  roomStatus === 'Occupied' ? 'status-occupied' : 'status-pending';
                
                return `
                    <div class="card">
                        <div class="card-title">
                            <span>${student.name}</span>
                            <span class="status ${statusClass}">${roomStatus}</span>
                        </div>
                        <div class="card-detail">
                            <i class="aid-card"></i>
                            <span>ID: ${student.id}</span>
                        </div>
                        <div class="card-detail">
                            <i class="abed"></i>
                            <span>Room: ${student.room}</span>
                        </div>
                        <div class="card-detail">
                            <i class="agraduation-cap"></i>
                            <span>Course: ${student.course}</span>
                        </div>
                        <div class="card-detail">
                            <i class="aenvelope"></i>
                            <span>${student.email}</span>
                        </div>
                        <div class="action-buttons">
                            <button class="action-btn edit" onclick="editStudent('${student.id}')">
                                <i class="aedit"></i> Edit
                            </button>
                            <button class="action-btn delete" onclick="deleteStudent('${student.id}')">
                                <i class="atrash"></i> Delete
                            </button>
                        </div>
                    </div>
                `;
            }).join('');
        }


        function renderRooms(filter = '') {
            const roomList = document.getElementById('room-list');
            const filteredRooms = hostelData.rooms.filter(room => 
                room.number.toLowerCase().includes(filter.toLowerCase()) ||
                room.type.toLowerCase().includes(filter.toLowerCase()) ||
                room.status.toLowerCase().includes(filter.toLowerCase())
            );
            
            roomList.innerHTML = filteredRooms.map(room => {
                const statusClass = room.status === 'Available' ? 'status-available' : 
                                  room.status === 'Occupied' ? 'status-occupied' : 'status-pending';
                
            
                const occupantNames = room.occupants.map(id => {
                    const student = hostelData.students.find(s => s.id === id);
                    return student ? student.name : 'Unknown';
                }).join(', ');
                
                return `
                    <div class="card">
                        <div class="card-title">
                            <span>Room ${room.number}</span>
                            <span class="status ${statusClass}">${room.status}</span>
                        </div>
                        <div class="card-detail">
                            <i class="ahome"></i>
                            <span>Type: ${room.type}</span>
                        </div>
                        <div class="card-detail">
                            <i class="auser-friends"></i>
                            <span>Capacity: ${room.occupants.length}/${room.capacity}</span>
                        </div>
                        <div class="card-detail">
                            <i class="alayer-group"></i>
                            <span>Floor: ${room.floor}</span>
                        </div>
                        <div class="card-detail">
                            <i class="ausers"></i>
                            <span>Occupants: ${occupantNames || 'None'}</span>
                        </div>
                        <div class="action-buttons">
                            <button class="action-btn edit" onclick="editRoom('${room.number}')">
                                <i class="aedit"></i> Edit
                            </button>
                            <button class="action-btn delete" onclick="deleteRoom('${room.number}')">
                                <i class="atrash"></i> Delete
                            </button>
                        </div>
                    </div>
                `;
            }).join('');
        }

    
        function renderComplaints(filter = '') {
            const complaintList = document.getElementById('complaint-list');
            const filteredComplaints = hostelData.complaints.filter(complaint => 
                complaint.type.toLowerCase().includes(filter.toLowerCase()) ||
                complaint.studentName.toLowerCase().includes(filter.toLowerCase()) ||
                complaint.status.toLowerCase().includes(filter.toLowerCase()) ||
                complaint.room.toLowerCase().includes(filter.toLowerCase())
            );
            
            complaintList.innerHTML = filteredComplaints.map(complaint => {
                const statusClass = complaint.status === 'Pending' ? 'status-pending' : 'status-resolved';
                const priorityClass = complaint.priority === 'High' || complaint.priority === 'Emergency' ? 'status-occupied' : '';
                
                return `
                    <div class="card">
                        <div class="card-title">
                            <span>Complaint ${complaint.id}</span>
                            <span class="status ${statusClass}">${complaint.status}</span>
                        </div>
                        <div class="card-detail">
                            <i class="auser"></i>
                            <span>${complaint.studentName} (Room: ${complaint.room})</span>
                        </div>
                        <div class="card-detail">
                            <i class="atools"></i>
                            <span>Type: ${complaint.type}</span>
                        </div>
                        <div class="card-detail">
                            <i class="aflag ${priorityClass}"></i>
                            <span>Priority: ${complaint.priority}</span>
                        </div>
                        <div class="card-detail">
                            <i class="acomment-alt"></i>
                            <span>${complaint.description}</span>
                        </div>
                        <div class="card-detail">
                            <i class="acalendar-alt"></i>
                            <span>Submitted: ${new Date(complaint.date).toLocaleDateString()}</span>
                        </div>
                        <div class="action-buttons">
                            ${complaint.status === 'Pending' ? 
                                `<button class="action-btn resolve" onclick="resolveComplaint('${complaint.id}')">
                                    <i class="acheck"></i> Resolve
                                </button>` : ''
                            }
                            <button class="action-btn delete" onclick="deleteComplaint('${complaint.id}')">
                                <i class="atrash"></i> Delete
                            </button>
                        </div>
                    </div>
                `;
            }).join('');
        }

    
        function renderAvailability() {
            const availabilityList = document.getElementById('availability-list');
            const floorFilter = document.getElementById('filter-floor').value;
            const typeFilter = document.getElementById('filter-type').value;
            const statusFilter = document.getElementById('filter-status').value;
            
            const filteredRooms = hostelData.rooms.filter(room => {
                return (floorFilter === 'all' || room.floor === floorFilter) &&
                       (typeFilter === 'all' || room.type === typeFilter) &&
                       (statusFilter === 'all' || room.status === statusFilter);
            });
            
            availabilityList.innerHTML = filteredRooms.map(room => {
                const statusClass = room.status === 'Available' ? 'status-available' : 
                                  room.status === 'Occupied' ? 'status-occupied' : 'status-pending';
                
                
                const occupantNames = room.occupants.map(id => {
                    const student = hostelData.students.find(s => s.id === id);
                    return student ? student.name : 'Unknown';
                }).join(', ');
                
                return `
                    <div class="card">
                        <div class="card-title">
                            <span>Room ${room.number}</span>
                            <span class="status ${statusClass}">${room.status}</span>
                        </div>
                        <div class="card-detail">
                            <i class="ahome"></i>
                            <span>Type: ${room.type}</span>
                        </div>
                        <div class="card-detail">
                            <i class="alayer-group"></i>
                            <span>Floor: ${room.floor}</span>
                        </div>
                        <div class="card-detail">
                            <i class="auser-friends"></i>
                            <span>Capacity: ${room.occupants.length}/${room.capacity}</span>
                        </div>
                        <div class="card-detail">
                            <i class="ausers"></i>
                            <span>Occupants: ${occupantNames || 'None'}</span>
                        </div>
                        <div class="card-detail">
                            <i class="ainfo-circle"></i>
                            <span>${room.status === 'Available' ? 'Available for allocation' : 
                                   room.status === 'Occupied' ? 'Fully occupied' : 'Under maintenance'}</span>
                        </div>
                    </div>
                `;
            }).join('');
        }

    
        function populateRoomOptions() {
            const studentRoomSelect = document.getElementById('student-room');
            const complaintRoomSelect = document.getElementById('complaint-room');
            
            
            while (studentRoomSelect.options.length > 1) studentRoomSelect.remove(1);
            while (complaintRoomSelect.options.length > 1) complaintRoomSelect.remove(1);
            
        
            const availableRooms = hostelData.rooms.filter(room => 
                room.status === 'Available' || room.status === 'Occupied'
            );
            
            availableRooms.forEach(room => {
                const studentOption = document.createElement('option');
                studentOption.value = room.number;
                studentOption.textContent = `Room ${room.number} (${room.type}, ${room.status})`;
                studentRoomSelect.appendChild(studentOption);
                
                const complaintOption = document.createElement('option');
                complaintOption.value = room.number;
                complaintOption.textContent = `Room ${room.number} (${room.type})`;
                complaintRoomSelect.appendChild(complaintOption);
            });
        }

    
        function populateStudentOptions() {
            const complaintStudentSelect = document.getElementById('complaint-student');
            
        
            while (complaintStudentSelect.options.length > 1) complaintStudentSelect.remove(1);
            
            
            hostelData.students.forEach(student => {
                const option = document.createElement('option');
                option.value = student.id;
                option.textContent = `${student.name} (${student.id}, Room: ${student.room})`;
                complaintStudentSelect.appendChild(option);
            });
        }

    
        document.getElementById('student-form').addEventListener('submit', function(e) {
            e.preventDefault();
            
            const student = {
                id: document.getElementById('student-id').value,
                name: document.getElementById('student-name').value,
                email: document.getElementById('student-email').value,
                phone: document.getElementById('student-phone').value,
                room: document.getElementById('student-room').value,
                course: document.getElementById('student-course').value,
                dateAdded: new Date().toISOString()
            };
            
        
            const existingStudentIndex = hostelData.students.findIndex(s => s.id === student.id);
            
            if (existingStudentIndex !== -1) {
            
                hostelData.students[existingStudentIndex] = student;
                showNotification('Student record updated successfully!');
            } else {
        
                hostelData.students.push(student);
                
                
                const room = hostelData.rooms.find(r => r.number === student.room);
                if (room) {
                    if (!room.occupants.includes(student.id)) {
                        room.occupants.push(student.id);
                    }
                    if (room.occupants.length >= room.capacity) {
                        room.status = 'Occupied';
                    }
                }
                
                showNotification('Student record added successfully!');
            }
            
            saveData();
            updateDashboard();
            renderAll();
            this.reset();
        });

    
        document.getElementById('room-form').addEventListener('submit', function(e) {
            e.preventDefault();
            
            const room = {
                number: document.getElementById('room-number').value,
                type: document.getElementById('room-type').value,
                capacity: parseInt(document.getElementById('room-capacity').value),
                floor: document.getElementById('room-floor').value,
                status: document.getElementById('room-capacity').value > 0 ? 'Available' : 'Maintenance',
                occupants: []
            };
            
        
            const existingRoomIndex = hostelData.rooms.findIndex(r => r.number === room.number);
            
            if (existingRoomIndex !== -1) {
                
                room.occupants = hostelData.rooms[existingRoomIndex].occupants;
            
                if (room.occupants.length >= room.capacity) {
                    room.status = 'Occupied';
                }
                hostelData.rooms[existingRoomIndex] = room;
                showNotification('Room updated successfully!');
            } else {
            
                hostelData.rooms.push(room);
                showNotification('Room added successfully!');
            }
            
            saveData();
            updateDashboard();
            renderAll();
            this.reset();
        });


        document.getElementById('complaint-form').addEventListener('submit', function(e) {
            e.preventDefault();
            
            const studentId = document.getElementById('complaint-student').value;
            const student = hostelData.students.find(s => s.id === studentId);
            
            const complaint = {
                id: generateId('C'),
                studentId: studentId,
                studentName: student ? student.name : 'Unknown',
                room: document.getElementById('complaint-room').value,
                type: document.getElementById('complaint-type').value,
                priority: document.getElementById('complaint-priority').value,
                description: document.getElementById('complaint-description').value,
                status: 'Pending',
                date: new Date().toISOString()
            };
            
            hostelData.complaints.push(complaint);
            
            saveData();
            updateDashboard();
            renderAll();
            showNotification('Complaint submitted successfully!');
            this.reset();
        });

    
        document.getElementById('clear-student-form').addEventListener('click', function() {
            document.getElementById('student-form').reset();
        });

    
        document.getElementById('clear-room-form').addEventListener('click', function() {
            document.getElementById('room-form').reset();
        });

    
        document.getElementById('clear-complaint-form').addEventListener('click', function() {
            document.getElementById('complaint-form').reset();
        });

        
        document.getElementById('student-search').addEventListener('input', function(e) {
            renderStudents(e.target.value);
        });

        document.getElementById('room-search').addEventListener('input', function(e) {
            renderRooms(e.target.value);
        });

        document.getElementById('complaint-search').addEventListener('input', function(e) {
            renderComplaints(e.target.value);
        });

    
        document.getElementById('filter-floor').addEventListener('change', renderAvailability);
        document.getElementById('filter-type').addEventListener('change', renderAvailability);
        document.getElementById('filter-status').addEventListener('change', renderAvailability);

    
        document.querySelectorAll('.tab').forEach(tab => {
            tab.addEventListener('click', function() {
                const tabId = this.getAttribute('data-tab');
                
                
                document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
                this.classList.add('active');
                
                
                document.querySelectorAll('.tab-content').forEach(content => {
                    content.classList.remove('active');
                });
                document.getElementById(tabId).classList.add('active');
                
            
                if (tabId === 'students') {
                    renderStudents();
                } else if (tabId === 'rooms') {
                    renderRooms();
                } else if (tabId === 'complaints') {
                    renderComplaints();
                } else if (tabId === 'availability') {
                    renderAvailability();
                }
            });
        });

    
        window.editStudent = function(studentId) {
            const student = hostelData.students.find(s => s.id === studentId);
            if (student) {
                document.getElementById('student-id').value = student.id;
                document.getElementById('student-name').value = student.name;
                document.getElementById('student-email').value = student.email;
                document.getElementById('student-phone').value = student.phone;
                document.getElementById('student-room').value = student.room;
                document.getElementById('student-course').value = student.course;
                
            
                document.querySelector('[data-tab="students"]').click();
                
                showNotification(`Editing student: ${student.name}`);
            }
        };

        window.deleteStudent = function(studentId) {
            if (confirm('Are you sure you want to delete this student record?')) {
                const studentIndex = hostelData.students.findIndex(s => s.id === studentId);
                if (studentIndex !== -1) {
                    const student = hostelData.students[studentIndex];
                    
                    
                    const room = hostelData.rooms.find(r => r.number === student.room);
                    if (room) {
                        room.occupants = room.occupants.filter(id => id !== studentId);
                        if (room.occupants.length === 0) {
                            room.status = 'Available';
                        }
                    }
                    
            
                    hostelData.students.splice(studentIndex, 1);
                    
                    saveData();
                    updateDashboard();
                    renderAll();
                    showNotification('Student record deleted successfully!');
                }
            }
        };

    
        window.editRoom = function(roomNumber) {
            const room = hostelData.rooms.find(r => r.number === roomNumber);
            if (room) {
                document.getElementById('room-number').value = room.number;
                document.getElementById('room-type').value = room.type;
                document.getElementById('room-capacity').value = room.capacity;
                document.getElementById('room-floor').value = room.floor;
                
        
                document.querySelector('[data-tab="rooms"]').click();
                
                showNotification(`Editing room: ${room.number}`);
            }
        };

        window.deleteRoom = function(roomNumber) {
        
            const room = hostelData.rooms.find(r => r.number === roomNumber);
            if (room && room.occupants.length > 0) {
                alert('Cannot delete a room with occupants. Please reassign or remove occupants first.');
                return;
            }
            
            if (confirm('Are you sure you want to delete this room?')) {
                const roomIndex = hostelData.rooms.findIndex(r => r.number === roomNumber);
                if (roomIndex !== -1) {
                    hostelData.rooms.splice(roomIndex, 1);
                    
                    saveData();
                    updateDashboard();
                    renderAll();
                    showNotification('Room deleted successfully!');
                }
            }
        };

    
        window.resolveComplaint = function(complaintId) {
            const complaintIndex = hostelData.complaints.findIndex(c => c.id === complaintId);
            if (complaintIndex !== -1) {
                hostelData.complaints[complaintIndex].status = 'Resolved';
                
                saveData();
                updateDashboard();
                renderAll();
                showNotification('Complaint marked as resolved!');
            }
        };

        window.deleteComplaint = function(complaintId) {
            if (confirm('Are you sure you want to delete this complaint?')) {
                const complaintIndex = hostelData.complaints.findIndex(c => c.id === complaintId);
                if (complaintIndex !== -1) {
                    hostelData.complaints.splice(complaintIndex, 1);
                    
                    saveData();
                    updateDashboard();
                    renderAll();
                    showNotification('Complaint deleted successfully!');
                }
            }
        };

        
        function updateCurrentDate() {
            const now = new Date();
            const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
            document.getElementById('current-date').textContent = now.toLocaleDateString('en-US', options);
        }

    
        document.addEventListener('DOMContentLoaded', function() {
            updateCurrentDate();
            loadData();
            
        
            setInterval(() => {
                updateDashboard();
            }, 30000);
        });