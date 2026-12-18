label = "Goodies"

revertOriginal = _G.revertOriginal

about = [[
- Single Linkage Clustering
]]

V = ipe.Vector
-- This should calculate the distance between x and y
function Distance(x, y, memory)
    -- Receives x and y which are clusters / array of items in one cluster
    min_dist = -1
    for i=1, x.n do
        for j=i, y.n do
            if memory[{x[i], y[j]}] ~= nil then
                if min_dist > memory[{x[i], y[j]}] or min_dist == -1 then
                    min_dist = memory[{x[i], y[j]}]
                end
            else
                memory[{x[i],y[j]}] = x[i] - y[i]-- some distance calculation
                
            end
        end
    end
    memory[{x, y}] = min_dist
    return min_dist
end

-- recursive
function SingleLinkageClustering(points ) 
    if (#points > 1) then
        -- main loop
        -- want memory to be a sort of a hashmap that holds distance. Key = 2 element array, value = integer
        for i = 1, points.n do
            -- 
        end
        return singleLinkageClustering(points)
    elseif (#points == 1) then
        -- return. Stop point
        return points
    else 
        -- alert that there should be one or more points
    end
end
